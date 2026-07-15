import { createHash, randomBytes } from "node:crypto";
import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { UserRole, VerificationStatus } from "@prisma/client";
import { z } from "zod";
import { env } from "../lib/config.js";
import { HttpError } from "../lib/http-error.js";
import { sendEmail } from "../lib/notifications.js";
import { prisma } from "../lib/prisma.js";
import {
  type AuthenticatedRequest,
  requireAuth,
} from "../middleware/auth.js";

const router = Router();

const registrationSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().toLowerCase(),
  phone: z.string().trim().min(8).max(18).optional(),
  password: z.string().min(10).max(128),
  role: z.nativeEnum(UserRole),
  locale: z.enum(["en", "te", "hi", "ta", "kn", "ml"]).default("en"),
});

const loginSchema = z.object({
  email: z.string().trim().email().toLowerCase(),
  password: z.string().min(1),
});

const tokenSchema = z.object({
  token: z.string().min(32).max(256),
});

const emailSchema = z.object({
  email: z.string().trim().email().toLowerCase(),
});

const resetPasswordSchema = tokenSchema.extend({
  password: z.string().min(10).max(128),
});

function createAccessToken(
  userId: string,
  role: UserRole,
  status: VerificationStatus,
) {
  return jwt.sign({ role, status }, env.JWT_SECRET, {
    subject: userId,
    expiresIn: "15m",
    issuer: "mothermilk-connect",
    audience: "mothermilk-connect-web",
  });
}

function createOneTimeToken() {
  const token = randomBytes(32).toString("hex");
  return {
    token,
    hash: createHash("sha256").update(token).digest("hex"),
  };
}

function hashToken(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

async function deliverEmail(
  to: string,
  subject: string,
  html: string,
) {
  if (!env.RESEND_API_KEY) {
    return false;
  }
  try {
    await sendEmail(to, subject, html);
    return true;
  } catch {
    console.error("Authentication email delivery failed");
    return false;
  }
}

router.post("/register", async (request, response) => {
  const input = registrationSchema.parse(request.body);
  const passwordHash = await bcrypt.hash(input.password, 12);
  const verification = createOneTimeToken();
  const verificationExpiry = new Date(Date.now() + 24 * 60 * 60 * 1000);

  const user = await prisma.$transaction(async (transaction) => {
    const createdUser = await transaction.user.create({
      data: {
        name: input.name,
        email: input.email,
        phone: input.phone,
        passwordHash,
        role: input.role,
        locale: input.locale,
        emailVerifyHash: verification.hash,
        emailVerifyExpiry: verificationExpiry,
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        locale: true,
        status: true,
      },
    });

    if (input.role === UserRole.MOTHER) {
      await transaction.mother.create({ data: { userId: createdUser.id } });
    } else if (input.role === UserRole.DONOR) {
      await transaction.donor.create({ data: { userId: createdUser.id } });
    }
    return createdUser;
  });

  const verificationUrl = `${env.WEB_ORIGIN}/verify-email?token=${verification.token}`;
  const emailSent = await deliverEmail(
    user.email,
    "Verify your MotherMilk Connect email",
    `<p>Welcome to MotherMilk Connect.</p><p><a href="${verificationUrl}">Verify your email address</a>. This link expires in 24 hours.</p>`,
  );

  response.status(201).json({
    data: {
      user,
      emailSent,
      ...(env.NODE_ENV !== "production"
        ? { developmentVerificationToken: verification.token }
        : {}),
    },
  });
});

router.post("/login", async (request, response) => {
  const input = loginSchema.parse(request.body);
  const user = await prisma.user.findUnique({ where: { email: input.email } });

  if (!user?.passwordHash || !(await bcrypt.compare(input.password, user.passwordHash))) {
    throw new HttpError(401, "Email or password is incorrect");
  }
  if (!user.emailVerifiedAt) {
    throw new HttpError(403, "Verify your email before signing in", {
      reason: "EMAIL_UNVERIFIED",
      email: user.email,
    });
  }
  if (
    user.status === VerificationStatus.REJECTED ||
    user.status === VerificationStatus.SUSPENDED
  ) {
    throw new HttpError(403, "This account is not permitted to sign in");
  }

  await prisma.user.update({
    where: { id: user.id },
    data: { lastLoginAt: new Date() },
  });

  response.json({
    data: {
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        locale: user.locale,
        status: user.status,
        emailVerifiedAt: user.emailVerifiedAt,
      },
      accessToken: createAccessToken(user.id, user.role, user.status),
    },
  });
});

router.get(
  "/me",
  requireAuth,
  async (request: AuthenticatedRequest, response) => {
    const user = await prisma.user.findUnique({
      where: { id: request.user!.id },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        role: true,
        status: true,
        locale: true,
        emailVerifiedAt: true,
      },
    });
    if (!user) {
      throw new HttpError(401, "The authenticated account no longer exists");
    }
    response.json({ data: { user } });
  },
);

router.post("/forgot-password", async (request, response) => {
  const input = emailSchema.parse(request.body);
  const user = await prisma.user.findUnique({ where: { email: input.email } });
  let developmentResetToken: string | undefined;

  if (user?.passwordHash) {
    const reset = createOneTimeToken();
    await prisma.user.update({
      where: { id: user.id },
      data: {
        passwordResetHash: reset.hash,
        passwordResetExpiry: new Date(Date.now() + 60 * 60 * 1000),
      },
    });
    const resetUrl = `${env.WEB_ORIGIN}/reset-password?token=${reset.token}`;
    await deliverEmail(
      user.email,
      "Reset your MotherMilk Connect password",
      `<p><a href="${resetUrl}">Reset your password</a>. This link expires in one hour.</p>`,
    );
    if (env.NODE_ENV !== "production") {
      developmentResetToken = reset.token;
    }
  }

  response.json({
    data: {
      message:
        "If an account exists for that email, password reset instructions have been sent.",
      ...(developmentResetToken ? { developmentResetToken } : {}),
    },
  });
});

router.post("/reset-password", async (request, response) => {
  const input = resetPasswordSchema.parse(request.body);
  const user = await prisma.user.findFirst({
    where: {
      passwordResetHash: hashToken(input.token),
      passwordResetExpiry: { gt: new Date() },
    },
  });
  if (!user) {
    throw new HttpError(422, "This password reset link is invalid or expired");
  }
  await prisma.user.update({
    where: { id: user.id },
    data: {
      passwordHash: await bcrypt.hash(input.password, 12),
      passwordResetHash: null,
      passwordResetExpiry: null,
    },
  });
  response.json({ data: { message: "Your password has been reset" } });
});

router.post("/verify-email", async (request, response) => {
  const input = tokenSchema.parse(request.body);
  const user = await prisma.user.findFirst({
    where: {
      emailVerifyHash: hashToken(input.token),
      emailVerifyExpiry: { gt: new Date() },
    },
  });
  if (!user) {
    throw new HttpError(422, "This verification link is invalid or expired");
  }
  await prisma.user.update({
    where: { id: user.id },
    data: {
      emailVerifiedAt: new Date(),
      emailVerifyHash: null,
      emailVerifyExpiry: null,
    },
  });
  response.json({ data: { message: "Your email address is verified" } });
});

router.post("/resend-verification", async (request, response) => {
  const input = emailSchema.parse(request.body);
  const user = await prisma.user.findUnique({ where: { email: input.email } });
  let developmentVerificationToken: string | undefined;

  if (user && !user.emailVerifiedAt) {
    const verification = createOneTimeToken();
    await prisma.user.update({
      where: { id: user.id },
      data: {
        emailVerifyHash: verification.hash,
        emailVerifyExpiry: new Date(Date.now() + 24 * 60 * 60 * 1000),
      },
    });
    const verificationUrl = `${env.WEB_ORIGIN}/verify-email?token=${verification.token}`;
    await deliverEmail(
      user.email,
      "Verify your MotherMilk Connect email",
      `<p><a href="${verificationUrl}">Verify your email address</a>. This link expires in 24 hours.</p>`,
    );
    if (env.NODE_ENV !== "production") {
      developmentVerificationToken = verification.token;
    }
  }

  response.json({
    data: {
      message:
        "If the email is awaiting verification, a new link has been sent.",
      ...(developmentVerificationToken
        ? { developmentVerificationToken }
        : {}),
    },
  });
});

export { router as authRouter };

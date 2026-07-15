import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { UserRole } from "@prisma/client";
import { z } from "zod";
import { env } from "../lib/config.js";
import { HttpError } from "../lib/http-error.js";
import { prisma } from "../lib/prisma.js";

const router = Router();

const registrationSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().toLowerCase(),
  phone: z.string().trim().min(8).max(18).optional(),
  password: z.string().min(10).max(128),
  role: z.enum([UserRole.MOTHER, UserRole.DONOR]),
  locale: z.enum(["en", "te", "hi", "ta", "kn", "ml"]).default("en"),
});

const loginSchema = z.object({
  email: z.string().trim().email().toLowerCase(),
  password: z.string().min(1),
});

function createAccessToken(userId: string, role: UserRole) {
  return jwt.sign({ role }, env.JWT_SECRET, {
    subject: userId,
    expiresIn: "15m",
    issuer: "mothermilk-connect",
    audience: "mothermilk-connect-web",
  });
}

router.post("/register", async (request, response) => {
  const input = registrationSchema.parse(request.body);
  const passwordHash = await bcrypt.hash(input.password, 12);

  const user = await prisma.$transaction(async (transaction) => {
    const createdUser = await transaction.user.create({
      data: {
        name: input.name,
        email: input.email,
        phone: input.phone,
        passwordHash,
        role: input.role,
        locale: input.locale,
      },
      select: { id: true, name: true, email: true, role: true, locale: true },
    });

    if (input.role === UserRole.MOTHER) {
      await transaction.mother.create({ data: { userId: createdUser.id } });
    } else {
      await transaction.donor.create({ data: { userId: createdUser.id } });
    }
    return createdUser;
  });

  response.status(201).json({
    data: {
      user,
      accessToken: createAccessToken(user.id, user.role),
    },
  });
});

router.post("/login", async (request, response) => {
  const input = loginSchema.parse(request.body);
  const user = await prisma.user.findUnique({ where: { email: input.email } });

  if (!user?.passwordHash || !(await bcrypt.compare(input.password, user.passwordHash))) {
    throw new HttpError(401, "Email or password is incorrect");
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
      },
      accessToken: createAccessToken(user.id, user.role),
    },
  });
});

export { router as authRouter };

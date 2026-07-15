import { createHash } from "node:crypto";
import { Router } from "express";
import { NotificationChannel, UserRole } from "@prisma/client";
import { z } from "zod";
import { env } from "../lib/config.js";
import { HttpError } from "../lib/http-error.js";
import { sendEmail, sendSms } from "../lib/notifications.js";
import { prisma } from "../lib/prisma.js";
import {
  allowRoles,
  type AuthenticatedRequest,
  requireAuth,
} from "../middleware/auth.js";

const router = Router();

function escapeHtml(value: string) {
  return value.replace(
    /[&<>"']/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;",
      })[character]!,
  );
}

router.post(
  "/upload-signature",
  requireAuth,
  async (_request: AuthenticatedRequest, response) => {
    if (
      !env.CLOUDINARY_CLOUD_NAME ||
      !env.CLOUDINARY_API_KEY ||
      !env.CLOUDINARY_API_SECRET
    ) {
      throw new HttpError(503, "Cloud storage is not configured");
    }

    const timestamp = Math.floor(Date.now() / 1000);
    const folder = "mothermilk-connect/medical-documents";
    const signature = createHash("sha1")
      .update(`folder=${folder}&timestamp=${timestamp}${env.CLOUDINARY_API_SECRET}`)
      .digest("hex");

    response.json({
      data: {
        timestamp,
        folder,
        signature,
        apiKey: env.CLOUDINARY_API_KEY,
        cloudName: env.CLOUDINARY_CLOUD_NAME,
      },
    });
  },
);

router.post(
  "/notifications",
  requireAuth,
  allowRoles(UserRole.ADMIN, UserRole.HOSPITAL, UserRole.MILK_BANK),
  async (request: AuthenticatedRequest, response) => {
    const input = z
      .object({
        userId: z.string().cuid(),
        title: z.string().trim().min(2).max(150),
        body: z.string().trim().min(2).max(1000),
        channel: z.nativeEnum(NotificationChannel),
      })
      .parse(request.body);

    const user = await prisma.user.findUniqueOrThrow({
      where: { id: input.userId },
      select: { email: true, phone: true },
    });

    if (input.channel === NotificationChannel.EMAIL) {
      await sendEmail(user.email, input.title, `<p>${escapeHtml(input.body)}</p>`);
    }
    if (input.channel === NotificationChannel.SMS) {
      if (!user.phone) {
        throw new HttpError(422, "The recipient does not have a phone number");
      }
      await sendSms(user.phone, input.body);
    }

    const notification = await prisma.notification.create({
      data: {
        ...input,
        sentAt: new Date(),
      },
    });
    response.status(201).json({ data: notification });
  },
);

export { router as integrationsRouter };

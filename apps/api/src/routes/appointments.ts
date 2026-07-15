import { Router } from "express";
import { ConsultationMode, UserRole } from "@prisma/client";
import { z } from "zod";
import {
  allowRoles,
  type AuthenticatedRequest,
  requireAuth,
} from "../middleware/auth.js";
import { HttpError } from "../lib/http-error.js";
import { prisma } from "../lib/prisma.js";

const router = Router();

const appointmentSchema = z.object({
  consultantId: z.string().cuid(),
  startsAt: z.coerce.date().refine((value) => value > new Date(), {
    message: "Appointment time must be in the future",
  }),
  mode: z.nativeEnum(ConsultationMode),
  concern: z.string().trim().max(1000).optional(),
});

router.get("/consultants", async (request, response) => {
  const filters = z
    .object({
      language: z.string().trim().max(40).optional(),
      mode: z.nativeEnum(ConsultationMode).optional(),
      hospitalId: z.string().cuid().optional(),
      take: z.coerce.number().int().min(1).max(50).default(20),
    })
    .parse(request.query);

  const consultants = await prisma.consultant.findMany({
    where: {
      status: "VERIFIED",
      languages: filters.language ? { has: filters.language } : undefined,
      consultationModes: filters.mode ? { has: filters.mode } : undefined,
      hospitalId: filters.hospitalId,
    },
    take: filters.take,
    orderBy: [{ rating: "desc" }, { experienceYears: "desc" }],
    include: {
      user: { select: { name: true, avatarUrl: true, locale: true } },
      hospital: { select: { name: true, city: true } },
    },
  });

  response.json({ data: consultants });
});

router.post(
  "/",
  requireAuth,
  allowRoles(UserRole.MOTHER),
  async (request: AuthenticatedRequest, response) => {
    const input = appointmentSchema.parse(request.body);
    const mother = await prisma.mother.findUnique({
      where: { userId: request.user!.id },
    });
    if (!mother) {
      throw new HttpError(404, "Mother profile was not found");
    }

    const consultant = await prisma.consultant.findUniqueOrThrow({
      where: { id: input.consultantId },
    });

    const appointment = await prisma.appointment.create({
      data: {
        motherId: mother.id,
        consultantId: consultant.id,
        startsAt: input.startsAt,
        mode: input.mode,
        concern: input.concern,
        amountInPaise: consultant.feeInPaise,
      },
    });

    response.status(201).json({ data: appointment });
  },
);

export { router as appointmentsRouter };

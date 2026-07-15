import { Router } from "express";
import { UserRole } from "@prisma/client";
import { z } from "zod";
import {
  allowRoles,
  type AuthenticatedRequest,
  requireAuth,
} from "../middleware/auth.js";
import { HttpError } from "../lib/http-error.js";
import { prisma } from "../lib/prisma.js";

const router = Router();

async function ensureBabyAccess(userId: string, role: UserRole, babyId: string) {
  const baby =
    role === UserRole.MOTHER
      ? await prisma.baby.findFirst({
          where: { id: babyId, mother: { userId } },
          select: { id: true },
        })
      : role === UserRole.CONSULTANT
        ? await prisma.baby.findFirst({
            where: {
              id: babyId,
              mother: {
                appointments: {
                  some: {
                    consultant: { userId },
                    status: { in: ["CONFIRMED", "COMPLETED"] },
                  },
                },
              },
            },
            select: { id: true },
          })
        : role === UserRole.HOSPITAL
          ? await prisma.baby.findFirst({
              where: {
                id: babyId,
                orders: {
                  some: {
                    hospital: { coordinatorId: userId },
                    status: { not: "CANCELLED" },
                  },
                },
              },
              select: { id: true },
            })
          : null;
  if (!baby) {
    throw new HttpError(404, "Baby profile was not found");
  }
}

router.post(
  "/feeding",
  requireAuth,
  allowRoles(UserRole.MOTHER),
  async (request: AuthenticatedRequest, response) => {
    const input = z
      .object({
        babyId: z.string().cuid(),
        startedAt: z.coerce.date(),
        endedAt: z.coerce.date().optional(),
        source: z.enum(["BREAST", "EXPRESSED_MILK", "DONOR_MILK", "FORMULA"]),
        side: z.enum(["LEFT", "RIGHT", "BOTH"]).optional(),
        quantityMl: z.number().int().positive().max(1000).optional(),
        notes: z.string().trim().max(500).optional(),
      })
      .parse(request.body);

    await ensureBabyAccess(request.user!.id, request.user!.role, input.babyId);
    const feedingLog = await prisma.feedingLog.create({ data: input });
    response.status(201).json({ data: feedingLog });
  },
);

router.post(
  "/health-record",
  requireAuth,
  allowRoles(UserRole.MOTHER, UserRole.CONSULTANT, UserRole.HOSPITAL),
  async (request: AuthenticatedRequest, response) => {
    const input = z
      .object({
        babyId: z.string().cuid(),
        type: z.string().trim().min(2).max(50),
        title: z.string().trim().min(2).max(150),
        notes: z.string().trim().max(2000).optional(),
        measuredAt: z.coerce.date(),
        weightKg: z.number().positive().max(50).optional(),
        heightCm: z.number().positive().max(150).optional(),
        documentUrls: z.array(z.string().url()).max(10).default([]),
      })
      .parse(request.body);

    await ensureBabyAccess(request.user!.id, request.user!.role, input.babyId);

    const record = await prisma.healthRecord.create({
      data: { ...input, authorId: request.user!.id },
    });
    response.status(201).json({ data: record });
  },
);

router.get(
  "/baby/:babyId/timeline",
  requireAuth,
  allowRoles(UserRole.MOTHER, UserRole.CONSULTANT, UserRole.HOSPITAL),
  async (request: AuthenticatedRequest, response) => {
    const babyId = z.string().cuid().parse(request.params.babyId);
    await ensureBabyAccess(request.user!.id, request.user!.role, babyId);

    const [feedingLogs, healthRecords, vaccinations] = await Promise.all([
      prisma.feedingLog.findMany({
        where: { babyId },
        orderBy: { startedAt: "desc" },
        take: 100,
      }),
      prisma.healthRecord.findMany({
        where: { babyId },
        orderBy: { measuredAt: "desc" },
        take: 100,
      }),
      prisma.vaccination.findMany({
        where: { babyId },
        orderBy: { dueAt: "asc" },
      }),
    ]);

    response.json({ data: { feedingLogs, healthRecords, vaccinations } });
  },
);

export { router as trackingRouter };

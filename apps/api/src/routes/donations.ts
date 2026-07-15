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

const eligibilitySchema = z.object({
  dateOfBirth: z.coerce.date(),
  bloodGroup: z.string().trim().min(1).max(8),
  answers: z.record(z.union([z.boolean(), z.string(), z.number()])),
  medicalHistory: z.record(z.union([z.boolean(), z.string(), z.array(z.string())])),
  documentUrls: z.array(z.string().url()).max(10).default([]),
});

router.post(
  "/eligibility",
  requireAuth,
  allowRoles(UserRole.DONOR),
  async (request: AuthenticatedRequest, response) => {
    const input = eligibilitySchema.parse(request.body);
    const donor = await prisma.donor.findUnique({
      where: { userId: request.user!.id },
    });
    if (!donor) {
      throw new HttpError(404, "Donor profile was not found");
    }

    const updated = await prisma.donor.update({
      where: { id: donor.id },
      data: {
        dateOfBirth: input.dateOfBirth,
        bloodGroup: input.bloodGroup,
        eligibilityAnswers: input.answers,
        medicalHistory: input.medicalHistory,
        documentUrls: input.documentUrls,
        screeningStatus: "UNDER_REVIEW",
      },
      select: { id: true, screeningStatus: true, updatedAt: true },
    });

    response.json({ data: updated });
  },
);

router.post(
  "/schedule",
  requireAuth,
  allowRoles(UserRole.DONOR),
  async (request: AuthenticatedRequest, response) => {
    const input = z
      .object({
        milkBankId: z.string().cuid(),
        scheduledAt: z.coerce.date().refine((value) => value > new Date(), {
          message: "Collection time must be in the future",
        }),
        collectionAddress: z.string().trim().min(10).max(500),
      })
      .parse(request.body);

    const donor = await prisma.donor.findUnique({
      where: { userId: request.user!.id },
    });
    if (!donor || donor.screeningStatus !== "VERIFIED") {
      throw new HttpError(403, "Donor screening must be approved before collection");
    }

    const donation = await prisma.donation.create({
      data: {
        donorId: donor.id,
        milkBankId: input.milkBankId,
        scheduledAt: input.scheduledAt,
        collectionAddress: input.collectionAddress,
        status: "COLLECTION_SCHEDULED",
      },
    });

    response.status(201).json({ data: donation });
  },
);

router.get(
  "/mine",
  requireAuth,
  allowRoles(UserRole.DONOR),
  async (request: AuthenticatedRequest, response) => {
    const donor = await prisma.donor.findUnique({
      where: { userId: request.user!.id },
      include: {
        donations: {
          orderBy: { createdAt: "desc" },
          include: { milkBank: { select: { name: true, city: true } } },
        },
      },
    });
    response.json({ data: donor });
  },
);

export { router as donationsRouter };

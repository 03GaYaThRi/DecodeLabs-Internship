import { Router } from "express";
import { Prisma, VerificationStatus } from "@prisma/client";
import { z } from "zod";
import { prisma } from "../lib/prisma.js";

const router = Router();

const searchSchema = z.object({
  query: z.string().trim().max(100).optional(),
  city: z.string().trim().max(80).optional(),
  district: z.string().trim().max(80).optional(),
  pinCode: z.string().trim().max(10).optional(),
  open24x7: z.enum(["true", "false"]).optional(),
  emergency: z.enum(["true", "false"]).optional(),
  milkType: z.enum(["PRETERM", "TERM", "COLOSTRUM", "FORTIFIED"]).optional(),
  take: z.coerce.number().int().min(1).max(50).default(20),
});

router.get("/", async (request, response) => {
  const filters = searchSchema.parse(request.query);
  const where: Prisma.MilkBankWhereInput = {
    status: VerificationStatus.VERIFIED,
    city: filters.city
      ? { contains: filters.city, mode: "insensitive" }
      : undefined,
    district: filters.district
      ? { contains: filters.district, mode: "insensitive" }
      : undefined,
    pinCode: filters.pinCode,
    isOpen24x7: filters.open24x7 ? filters.open24x7 === "true" : undefined,
    emergencySupport: filters.emergency
      ? filters.emergency === "true"
      : undefined,
    OR: filters.query
      ? [
          { name: { contains: filters.query, mode: "insensitive" } },
          { hospitalName: { contains: filters.query, mode: "insensitive" } },
          { city: { contains: filters.query, mode: "insensitive" } },
          { district: { contains: filters.query, mode: "insensitive" } },
          { pinCode: { contains: filters.query } },
        ]
      : undefined,
    inventory: filters.milkType
      ? {
          some: {
            milkType: filters.milkType,
            availableMl: { gt: 0 },
            expiresAt: { gt: new Date() },
            released: true,
          },
        }
      : undefined,
  };

  const banks = await prisma.milkBank.findMany({
    where,
    take: filters.take,
    orderBy: [{ emergencySupport: "desc" }, { rating: "desc" }],
    include: {
      inventory: {
        where: {
          availableMl: { gt: 0 },
          expiresAt: { gt: new Date() },
          released: true,
        },
        select: { milkType: true, availableMl: true, expiresAt: true },
      },
    },
  });

  response.json({ data: banks, meta: { count: banks.length } });
});

router.get("/:id", async (request, response) => {
  const id = z.string().cuid().parse(request.params.id);
  const bank = await prisma.milkBank.findUniqueOrThrow({
    where: { id },
    include: {
      inventory: {
        where: { released: true, expiresAt: { gt: new Date() } },
        orderBy: { expiresAt: "asc" },
      },
    },
  });
  response.json({ data: bank });
});

export { router as milkBanksRouter };

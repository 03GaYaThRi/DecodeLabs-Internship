import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import { env } from "./lib/config.js";
import { prisma } from "./lib/prisma.js";
import { aiRouter } from "./routes/ai.js";
import { appointmentsRouter } from "./routes/appointments.js";
import { authRouter } from "./routes/auth.js";
import { donationsRouter } from "./routes/donations.js";
import { integrationsRouter } from "./routes/integrations.js";
import { milkBanksRouter } from "./routes/milk-banks.js";
import { trackingRouter } from "./routes/tracking.js";
import { errorHandler, notFound } from "./middleware/error-handler.js";

const app = express();

app.set("trust proxy", 1);
app.disable("x-powered-by");
app.use(helmet());
app.use(
  cors({
    origin: env.WEB_ORIGIN,
    credentials: true,
    methods: ["GET", "POST", "PATCH", "DELETE", "OPTIONS"],
  }),
);
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: false, limit: "1mb" }));
app.use(
  "/api",
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 200,
    standardHeaders: "draft-7",
    legacyHeaders: false,
  }),
);
app.use(
  "/api/auth",
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 20,
    standardHeaders: "draft-7",
    legacyHeaders: false,
  }),
);

app.get("/health", async (_request, response) => {
  await prisma.$queryRaw`SELECT 1`;
  response.json({
    status: "ok",
    service: "mothermilk-connect-api",
    timestamp: new Date().toISOString(),
  });
});

app.use("/api/auth", authRouter);
app.use("/api/milk-banks", milkBanksRouter);
app.use("/api/appointments", appointmentsRouter);
app.use("/api/donations", donationsRouter);
app.use("/api/tracking", trackingRouter);
app.use("/api/ai", aiRouter);
app.use("/api/integrations", integrationsRouter);
app.use(notFound);
app.use(errorHandler);

const server = app.listen(env.PORT, () => {
  console.log(`MotherMilk Connect API listening on port ${env.PORT}`);
});

function shutdown() {
  server.close(async () => {
    await prisma.$disconnect();
    process.exit(0);
  });
}

process.on("SIGTERM", shutdown);
process.on("SIGINT", shutdown);

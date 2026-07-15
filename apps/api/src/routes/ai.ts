import { Router } from "express";
import { z } from "zod";
import { env } from "../lib/config.js";
import type { AuthenticatedRequest } from "../middleware/auth.js";
import { requireAuth } from "../middleware/auth.js";
import { HttpError } from "../lib/http-error.js";
import { prisma } from "../lib/prisma.js";

const router = Router();

const requestSchema = z.object({
  message: z.string().trim().min(2).max(2000),
  language: z.enum(["en", "te", "hi", "ta", "kn", "ml"]).default("en"),
  babyId: z.string().cuid().optional(),
  history: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().max(4000),
      }),
    )
    .max(12)
    .default([]),
});

const emergencyPattern =
  /\b(not breathing|blue lips|seizure|unconscious|choking|severe bleeding|high fever|difficulty breathing)\b/i;

async function askOpenAI(
  input: z.infer<typeof requestSchema>,
  systemPrompt: string,
) {
  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env.OPENAI_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      temperature: 0.25,
      messages: [
        { role: "system", content: systemPrompt },
        ...input.history,
        { role: "user", content: input.message },
      ],
    }),
  });
  if (!response.ok) {
    throw new HttpError(502, "AI guidance service is temporarily unavailable");
  }
  const payload = (await response.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
  };
  return payload.choices?.[0]?.message?.content;
}

async function askGemini(
  input: z.infer<typeof requestSchema>,
  systemPrompt: string,
) {
  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${env.GEMINI_API_KEY}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemPrompt }] },
        contents: [
          ...input.history.map((item) => ({
            role: item.role === "assistant" ? "model" : "user",
            parts: [{ text: item.content }],
          })),
          { role: "user", parts: [{ text: input.message }] },
        ],
      }),
    },
  );
  if (!response.ok) {
    throw new HttpError(502, "AI guidance service is temporarily unavailable");
  }
  const payload = (await response.json()) as {
    candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
  };
  return payload.candidates?.[0]?.content?.parts?.[0]?.text;
}

router.post(
  "/guidance",
  requireAuth,
  async (request: AuthenticatedRequest, response) => {
    const input = requestSchema.parse(request.body);
    const isEmergency = emergencyPattern.test(input.message);

    if (isEmergency) {
      const message =
        "This may be an emergency. Call your local emergency number or go to the nearest emergency department now. Do not wait for online advice.";
      await prisma.aIChat.create({
        data: {
          userId: request.user!.id,
          babyId: input.babyId,
          language: input.language,
          messages: [...input.history, { role: "user", content: input.message }, { role: "assistant", content: message }],
          riskLevel: "HIGH",
          escalatedAt: new Date(),
        },
      });
      response.json({ data: { message, riskLevel: "HIGH", emergency: true } });
      return;
    }

    const systemPrompt = `You are Maya, a careful maternal and infant feeding education assistant. Reply in language code ${input.language}. Give concise, evidence-aligned educational information about breastfeeding, milk supply, donor milk, nutrition, latching, storage, growth, and vaccinations. Never diagnose, prescribe, or replace a clinician. Ask users to contact a qualified clinician for personalized medical advice. For red flags, advise immediate emergency care. Never shame feeding choices.`;

    let message: string | undefined;
    let provider: "openai" | "gemini";
    if (env.OPENAI_API_KEY) {
      message = await askOpenAI(input, systemPrompt);
      provider = "openai";
    } else if (env.GEMINI_API_KEY) {
      message = await askGemini(input, systemPrompt);
      provider = "gemini";
    } else {
      throw new HttpError(503, "No AI provider is configured");
    }

    if (!message) {
      throw new HttpError(502, "The AI provider returned an empty response");
    }

    await prisma.aIChat.create({
      data: {
        userId: request.user!.id,
        babyId: input.babyId,
        language: input.language,
        messages: [...input.history, { role: "user", content: input.message }, { role: "assistant", content: message }],
      },
    });

    response.json({
      data: {
        message,
        riskLevel: "LOW",
        emergency: false,
        provider,
        disclaimer: "Educational guidance only; not a medical diagnosis.",
      },
    });
  },
);

export { router as aiRouter };

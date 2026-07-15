import { env } from "./config.js";
import { HttpError } from "./http-error.js";

export async function sendEmail(to: string, subject: string, html: string) {
  if (!env.RESEND_API_KEY) {
    throw new HttpError(503, "Email provider is not configured");
  }
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: "MotherMilk Connect <care@notifications.mothermilkconnect.org>",
      to: [to],
      subject,
      html,
    }),
  });
  if (!response.ok) {
    throw new HttpError(502, "Email notification could not be delivered");
  }
  return response.json();
}

export async function sendSms(to: string, body: string) {
  if (
    !env.TWILIO_ACCOUNT_SID ||
    !env.TWILIO_AUTH_TOKEN ||
    !env.TWILIO_PHONE_NUMBER
  ) {
    throw new HttpError(503, "SMS provider is not configured");
  }

  const credentials = Buffer.from(
    `${env.TWILIO_ACCOUNT_SID}:${env.TWILIO_AUTH_TOKEN}`,
  ).toString("base64");
  const form = new URLSearchParams({
    To: to,
    From: env.TWILIO_PHONE_NUMBER,
    Body: body,
  });
  const response = await fetch(
    `https://api.twilio.com/2010-04-01/Accounts/${env.TWILIO_ACCOUNT_SID}/Messages.json`,
    {
      method: "POST",
      headers: {
        Authorization: `Basic ${credentials}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: form,
    },
  );
  if (!response.ok) {
    throw new HttpError(502, "SMS notification could not be delivered");
  }
  return response.json();
}

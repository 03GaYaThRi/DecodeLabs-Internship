import { NextRequest, NextResponse } from "next/server";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api";
const AUTH_COOKIE = "mothermilk_access_token";

interface AuthResponse {
  data?: {
    accessToken?: string;
  };
}

async function proxyAuth(request: NextRequest, action: string) {
  if (action === "logout") {
    const response = NextResponse.json({ data: { message: "Signed out" } });
    response.cookies.delete(AUTH_COOKIE);
    return response;
  }

  const upstream = await fetch(`${API_URL}/auth/${action}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: await request.text(),
    cache: "no-store",
  });
  const payload = (await upstream.json()) as AuthResponse;
  const response = NextResponse.json(payload, { status: upstream.status });

  if (upstream.ok && action === "login" && payload.data?.accessToken) {
    response.cookies.set(AUTH_COOKIE, payload.data.accessToken, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 15 * 60,
    });
  }
  return response;
}

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ action: string }> },
) {
  const { action } = await context.params;
  const allowedActions = new Set([
    "login",
    "register",
    "logout",
    "forgot-password",
    "reset-password",
    "verify-email",
    "resend-verification",
  ]);
  if (!allowedActions.has(action)) {
    return NextResponse.json(
      { error: { message: "Authentication action not found" } },
      { status: 404 },
    );
  }

  try {
    return await proxyAuth(request, action);
  } catch {
    return NextResponse.json(
      {
        error: {
          message: "Authentication service is temporarily unavailable",
        },
      },
      { status: 503 },
    );
  }
}

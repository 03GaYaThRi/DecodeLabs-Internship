import { cookies } from "next/headers";
import { NextResponse } from "next/server";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api";
const AUTH_COOKIE = "mothermilk_access_token";

export async function GET() {
  const token = (await cookies()).get(AUTH_COOKIE)?.value;
  if (!token) {
    return NextResponse.json(
      { error: { message: "Authentication is required" } },
      { status: 401 },
    );
  }

  try {
    const upstream = await fetch(`${API_URL}/auth/me`, {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
    });
    const payload = await upstream.json();
    const response = NextResponse.json(payload, { status: upstream.status });
    if (upstream.status === 401) {
      response.cookies.delete(AUTH_COOKIE);
    }
    return response;
  } catch {
    return NextResponse.json(
      { error: { message: "Authentication service is temporarily unavailable" } },
      { status: 503 },
    );
  }
}

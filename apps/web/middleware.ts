import { NextRequest, NextResponse } from "next/server";
import { dashboardPathRoles, roleDashboardPaths, type UserRole } from "@/lib/auth";

const AUTH_COOKIE = "mothermilk_access_token";

interface JwtPayload {
  sub: string;
  role: UserRole;
  exp: number;
  iss: string;
  aud: string;
}

function decodeBase64Url(value: string) {
  const normalized = value.replace(/-/g, "+").replace(/_/g, "/");
  const padded = normalized.padEnd(Math.ceil(normalized.length / 4) * 4, "=");
  return Uint8Array.from(atob(padded), (character) => character.charCodeAt(0));
}

async function verifyToken(token: string): Promise<JwtPayload | null> {
  const secret = process.env.JWT_SECRET;
  const [header, payload, signature] = token.split(".");
  if (!secret || !header || !payload || !signature) {
    return null;
  }

  try {
    const parsedHeader = JSON.parse(
      new TextDecoder().decode(decodeBase64Url(header)),
    ) as { alg?: string };
    if (parsedHeader.alg !== "HS256") {
      return null;
    }
    const key = await crypto.subtle.importKey(
      "raw",
      new TextEncoder().encode(secret),
      { name: "HMAC", hash: "SHA-256" },
      false,
      ["verify"],
    );
    const valid = await crypto.subtle.verify(
      "HMAC",
      key,
      decodeBase64Url(signature),
      new TextEncoder().encode(`${header}.${payload}`),
    );
    if (!valid) {
      return null;
    }

    const claims = JSON.parse(
      new TextDecoder().decode(decodeBase64Url(payload)),
    ) as JwtPayload;
    if (
      claims.exp <= Math.floor(Date.now() / 1000) ||
      claims.iss !== "mothermilk-connect" ||
      claims.aud !== "mothermilk-connect-web" ||
      !roleDashboardPaths[claims.role]
    ) {
      return null;
    }
    return claims;
  } catch {
    return null;
  }
}

export async function middleware(request: NextRequest) {
  const token = request.cookies.get(AUTH_COOKIE)?.value;
  const loginUrl = new URL("/login", request.url);
  loginUrl.searchParams.set(
    "next",
    `${request.nextUrl.pathname}${request.nextUrl.search}`,
  );

  if (!token) {
    return NextResponse.redirect(loginUrl);
  }

  const claims = await verifyToken(token);
  if (!claims) {
    const response = NextResponse.redirect(loginUrl);
    response.cookies.delete(AUTH_COOKIE);
    return response;
  }

  if (request.nextUrl.pathname === "/dashboard") {
    return NextResponse.redirect(
      new URL(roleDashboardPaths[claims.role], request.url),
    );
  }

  const requiredRole = dashboardPathRoles[request.nextUrl.pathname];
  if (requiredRole && requiredRole !== claims.role) {
    return NextResponse.redirect(
      new URL(roleDashboardPaths[claims.role], request.url),
    );
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*"],
};

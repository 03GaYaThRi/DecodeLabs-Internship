import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { UserRole } from "@prisma/client";
import { env } from "../lib/config.js";
import { HttpError } from "../lib/http-error.js";

export interface AuthenticatedRequest extends Request {
  user?: {
    id: string;
    role: UserRole;
  };
}

interface AccessTokenPayload extends jwt.JwtPayload {
  sub: string;
  role: UserRole;
}

export function requireAuth(
  request: AuthenticatedRequest,
  _response: Response,
  next: NextFunction,
) {
  const authorization = request.header("authorization");
  if (!authorization?.startsWith("Bearer ")) {
    return next(new HttpError(401, "Authentication is required"));
  }

  try {
    const payload = jwt.verify(
      authorization.slice("Bearer ".length),
      env.JWT_SECRET,
      {
        algorithms: ["HS256"],
        issuer: "mothermilk-connect",
        audience: "mothermilk-connect-web",
      },
    ) as AccessTokenPayload;
    if (
      typeof payload.sub !== "string" ||
      !Object.values(UserRole).includes(payload.role)
    ) {
      throw new Error("Invalid access token payload");
    }
    request.user = { id: payload.sub, role: payload.role };
    return next();
  } catch {
    return next(new HttpError(401, "The access token is invalid or expired"));
  }
}

export function allowRoles(...roles: UserRole[]) {
  return (
    request: AuthenticatedRequest,
    _response: Response,
    next: NextFunction,
  ) => {
    if (!request.user) {
      return next(new HttpError(401, "Authentication is required"));
    }
    if (!roles.includes(request.user.role)) {
      return next(new HttpError(403, "You do not have access to this resource"));
    }
    return next();
  };
}

import type { NextFunction, Request, Response } from "express";
import { db } from "../config/db.js";
import { AppError } from "../utils/app-error.js";
import { verifyToken } from "../utils/jwt.js";

export function authMiddleware(req: Request, _res: Response, next: NextFunction) {
  const authorizationHeader = req.headers.authorization;

  if (!authorizationHeader?.startsWith("Bearer ")) {
    return next(new AppError("Authentication required", 401, "AUTH_REQUIRED"));
  }

  const token = authorizationHeader.slice("Bearer ".length).trim();

  try {
    const payload = verifyToken(token);

    void db.user
      .findUnique({
        where: {
          id: payload.id,
        },
      })
      .then((user: { id: string; email: string; name: string; role: "ADMIN" | "STAFF"; isActive: boolean } | null) => {
        if (!user || !user.isActive) {
          return next(new AppError("Authentication required", 401, "AUTH_REQUIRED"));
        }

        req.user = {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
          isActive: user.isActive,
        };

        return next();
      })
      .catch(next);
  } catch {
    next(new AppError("Invalid or expired token", 401, "INVALID_TOKEN"));
  }
}
export function optionalAuthMiddleware(req: Request, _res: Response, next: NextFunction) {
  const authorizationHeader = req.headers.authorization;

  if (!authorizationHeader?.startsWith("Bearer ")) {
    return next();
  }

  try {
    req.user = verifyToken(authorizationHeader.slice("Bearer ".length).trim());
  } catch {
    req.user = undefined;
  }

  next();
}

import type { NextFunction, Request, Response } from "express";
import { AppError } from "../utils/app-error.js";

export function roleMiddleware(allowedRoles: Array<"ADMIN" | "STAFF">) {
  return (req: Request, _res: Response, next: NextFunction) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return next(new AppError("Forbidden", 403, "FORBIDDEN"));
    }

    next();
  };
}

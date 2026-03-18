import { PrismaClient } from "@prisma/client";

declare global {
  var __clientflowPrisma__: PrismaClient | undefined;
}

export const db =
  global.__clientflowPrisma__ ??
  new PrismaClient({
    log: ["warn", "error"],
  });

if (process.env.NODE_ENV !== "production") {
  global.__clientflowPrisma__ = db;
}

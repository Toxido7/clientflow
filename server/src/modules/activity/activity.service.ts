import { db } from "../../config/db.js";
import type { CreateActivityLogInput } from "./activity.types.js";

export const activityService = {
  createLog: async (input: CreateActivityLogInput) => {
    return db.activityLog.create({
      data: input,
    });
  },
  list: async (filters?: { limit?: number; action?: string; entityType?: string }) => {
    return db.activityLog.findMany({
      where: {
        ...(filters?.action ? { action: filters.action } : {}),
        ...(filters?.entityType ? { entityType: filters.entityType } : {}),
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
      ...(filters?.limit ? { take: filters.limit } : {}),
    });
  },
};

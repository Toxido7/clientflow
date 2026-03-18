import type { Request, Response } from "express";
import { activityService } from "./activity.service.js";

export const activityController = {
  list: async (req: Request, res: Response) => {
    const activity = await activityService.list({
      limit: typeof req.query.limit === "string" ? Number(req.query.limit) : undefined,
      action: typeof req.query.action === "string" ? req.query.action : undefined,
      entityType: typeof req.query.entityType === "string" ? req.query.entityType : undefined,
    });

    return res.status(200).json({
      success: true,
      data: activity,
    });
  },
};

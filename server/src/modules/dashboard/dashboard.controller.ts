import type { Request, Response } from "express";
import { dashboardService } from "./dashboard.service.js";

export const dashboardController = {
  stats: async (_req: Request, res: Response) => {
    const stats = await dashboardService.getStats();

    return res.status(200).json({
      success: true,
      data: stats,
    });
  },
  activity: async (req: Request, res: Response) => {
    const activity = await dashboardService.getRecentActivity({
      limit: typeof req.query.limit === "string" ? Number(req.query.limit) : undefined,
    });

    return res.status(200).json({
      success: true,
      data: activity,
    });
  },
};

import type { Request, Response } from "express";
import { usersService } from "./users.service.js";

export const usersController = {
  list: async (req: Request, res: Response) => {
    const users = await usersService.list({
      search: typeof req.query.search === "string" ? req.query.search : undefined,
      role: typeof req.query.role === "string" ? (req.query.role as "ADMIN" | "STAFF") : undefined,
      isActive: typeof req.query.isActive === "string" ? req.query.isActive === "true" : undefined,
    });

    return res.status(200).json({
      success: true,
      data: users,
    });
  },
  getById: async (req: Request, res: Response) => {
    const user = await usersService.getById(String(req.params.id), req.user!);

    return res.status(200).json({
      success: true,
      data: user,
    });
  },
  getCurrentUser: async (req: Request, res: Response) => {
    const user = await usersService.getCurrentUser(req.user!);

    return res.status(200).json({
      success: true,
      data: user,
    });
  },
  updateCurrentUser: async (req: Request, res: Response) => {
    const user = await usersService.updateCurrentUser(req.body, req.user!);

    return res.status(200).json({
      success: true,
      data: user,
    });
  },
  updateCurrentUserPassword: async (req: Request, res: Response) => {
    await usersService.updateCurrentUserPassword(req.body, req.user!);

    return res.status(200).json({
      success: true,
      data: {
        message: "Password updated successfully",
      },
    });
  },
  updateRole: async (req: Request, res: Response) => {
    const user = await usersService.updateRole(String(req.params.id), req.body.role, req.user!);

    return res.status(200).json({
      success: true,
      data: user,
    });
  },
  updateStatus: async (req: Request, res: Response) => {
    const user = await usersService.updateStatus(String(req.params.id), req.body.isActive, req.user!);

    return res.status(200).json({
      success: true,
      data: user,
    });
  },
};

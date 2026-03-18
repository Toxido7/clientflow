import type { Request, Response } from "express";
import { authService } from "./auth.service.js";

export const authController = {
  login: async (req: Request, res: Response) => {
    const payload = await authService.login(req.body);
    return res.status(200).json({
      success: true,
      data: payload,
    });
  },
  register: async (req: Request, res: Response) => {
    const payload = await authService.register(req.body);
    return res.status(201).json({
      success: true,
      data: payload,
    });
  },
  logout: async (_req: Request, res: Response) => {
    return res.status(200).json({
      success: true,
      data: {
        message: "Logged out successfully",
      },
    });
  },
  me: async (req: Request, res: Response) => {
    const user = await authService.me(req.user!.id);
    return res.status(200).json({
      success: true,
      data: user,
    });
  },
};

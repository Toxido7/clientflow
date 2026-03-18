import type { Request, Response } from "express";
import { clientsService } from "./clients.service.js";

export const clientsController = {
  list: async (req: Request, res: Response) => {
    const clients = await clientsService.list({
      search: typeof req.query.search === "string" ? req.query.search : undefined,
      status: typeof req.query.status === "string" ? (req.query.status as "LEAD" | "ACTIVE" | "INACTIVE" | "VIP") : undefined,
    });

    return res.status(200).json({
      success: true,
      data: clients,
    });
  },
  getById: async (req: Request, res: Response) => {
    const client = await clientsService.getById(String(req.params.id));

    return res.status(200).json({
      success: true,
      data: client,
    });
  },
  create: async (req: Request, res: Response) => {
    const client = await clientsService.create(req.body, req.user!);

    return res.status(201).json({
      success: true,
      data: client,
    });
  },
  update: async (req: Request, res: Response) => {
    const client = await clientsService.update(String(req.params.id), req.body, req.user!);

    return res.status(200).json({
      success: true,
      data: client,
    });
  },
  remove: async (req: Request, res: Response) => {
    await clientsService.remove(String(req.params.id), req.user!);

    return res.status(200).json({
      success: true,
      data: {
        message: "Client deleted successfully",
      },
    });
  },
};

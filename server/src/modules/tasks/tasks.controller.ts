import type { Request, Response } from "express";
import { tasksService } from "./tasks.service.js";

export const tasksController = {
  list: async (req: Request, res: Response) => {
    const tasks = await tasksService.list({
      search: typeof req.query.search === "string" ? req.query.search : undefined,
      status: typeof req.query.status === "string" ? (req.query.status as "TODO" | "IN_PROGRESS" | "DONE" | "OVERDUE") : undefined,
      priority: typeof req.query.priority === "string" ? (req.query.priority as "LOW" | "MEDIUM" | "HIGH" | "URGENT") : undefined,
      assignedToId: typeof req.query.assignedToId === "string" ? req.query.assignedToId : undefined,
      clientId: typeof req.query.clientId === "string" ? req.query.clientId : undefined,
    });

    return res.status(200).json({
      success: true,
      data: tasks,
    });
  },
  getById: async (req: Request, res: Response) => {
    const task = await tasksService.getById(String(req.params.id));

    return res.status(200).json({
      success: true,
      data: task,
    });
  },
  create: async (req: Request, res: Response) => {
    const task = await tasksService.create(req.body, req.user!);

    return res.status(201).json({
      success: true,
      data: task,
    });
  },
  update: async (req: Request, res: Response) => {
    const task = await tasksService.update(String(req.params.id), req.body, req.user!);

    return res.status(200).json({
      success: true,
      data: task,
    });
  },
  remove: async (req: Request, res: Response) => {
    await tasksService.remove(String(req.params.id), req.user!);

    return res.status(200).json({
      success: true,
      data: {
        message: "Task deleted successfully",
      },
    });
  },
};

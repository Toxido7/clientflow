import { Router } from "express";
import { authMiddleware } from "../../middleware/auth.middleware.js";
import { validate } from "../../middleware/validate.middleware.js";
import { asyncHandler } from "../../utils/async-handler.js";
import { tasksController } from "./tasks.controller.js";
import { createTaskSchema, listTasksSchema, taskIdParamsSchema, updateTaskSchema } from "./tasks.schema.js";

const tasksRouter = Router();

tasksRouter.use(authMiddleware);

tasksRouter.get("/", validate(listTasksSchema), asyncHandler(tasksController.list));
tasksRouter.get("/:id", validate(taskIdParamsSchema), asyncHandler(tasksController.getById));
tasksRouter.post("/", validate(createTaskSchema), asyncHandler(tasksController.create));
tasksRouter.patch("/:id", validate(updateTaskSchema), asyncHandler(tasksController.update));
tasksRouter.delete("/:id", validate(taskIdParamsSchema), asyncHandler(tasksController.remove));

export { tasksRouter };

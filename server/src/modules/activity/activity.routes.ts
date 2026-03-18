import { Router } from "express";
import { authMiddleware } from "../../middleware/auth.middleware.js";
import { validate } from "../../middleware/validate.middleware.js";
import { asyncHandler } from "../../utils/async-handler.js";
import { activityController } from "./activity.controller.js";
import { listActivitySchema } from "./activity.schema.js";

const activityRouter = Router();

activityRouter.use(authMiddleware);

activityRouter.get("/", validate(listActivitySchema), asyncHandler(activityController.list));

export { activityRouter };

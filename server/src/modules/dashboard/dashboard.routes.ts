import { Router } from "express";
import { authMiddleware } from "../../middleware/auth.middleware.js";
import { asyncHandler } from "../../utils/async-handler.js";
import { dashboardController } from "./dashboard.controller.js";

const dashboardRouter = Router();

dashboardRouter.use(authMiddleware);

dashboardRouter.get("/stats", asyncHandler(dashboardController.stats));
dashboardRouter.get("/activity", asyncHandler(dashboardController.activity));

export { dashboardRouter };

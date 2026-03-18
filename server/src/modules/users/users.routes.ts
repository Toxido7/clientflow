import { Router } from "express";
import { authMiddleware } from "../../middleware/auth.middleware.js";
import { roleMiddleware } from "../../middleware/role.middleware.js";
import { validate } from "../../middleware/validate.middleware.js";
import { asyncHandler } from "../../utils/async-handler.js";
import { usersController } from "./users.controller.js";
import {
  listUsersSchema,
  updateCurrentUserPasswordSchema,
  updateCurrentUserSchema,
  updateUserRoleSchema,
  updateUserStatusSchema,
  userIdParamsSchema,
} from "./users.schema.js";

const usersRouter = Router();

usersRouter.use(authMiddleware);

usersRouter.get("/me", asyncHandler(usersController.getCurrentUser));
usersRouter.patch("/me", validate(updateCurrentUserSchema), asyncHandler(usersController.updateCurrentUser));
usersRouter.patch("/me/password", validate(updateCurrentUserPasswordSchema), asyncHandler(usersController.updateCurrentUserPassword));
usersRouter.get("/", validate(listUsersSchema), asyncHandler(usersController.list));
usersRouter.get("/:id", validate(userIdParamsSchema), asyncHandler(usersController.getById));
usersRouter.patch("/:id/role", roleMiddleware(["ADMIN"]), validate(updateUserRoleSchema), asyncHandler(usersController.updateRole));
usersRouter.patch("/:id/status", roleMiddleware(["ADMIN"]), validate(updateUserStatusSchema), asyncHandler(usersController.updateStatus));

export { usersRouter };

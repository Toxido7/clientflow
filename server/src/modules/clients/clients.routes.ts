import { Router } from "express";
import { authMiddleware } from "../../middleware/auth.middleware.js";
import { validate } from "../../middleware/validate.middleware.js";
import { asyncHandler } from "../../utils/async-handler.js";
import { clientsController } from "./clients.controller.js";
import { clientIdParamsSchema, createClientSchema, listClientsSchema, updateClientSchema } from "./clients.schema.js";

const clientsRouter = Router();

clientsRouter.use(authMiddleware);

clientsRouter.get("/", validate(listClientsSchema), asyncHandler(clientsController.list));
clientsRouter.get("/:id", validate(clientIdParamsSchema), asyncHandler(clientsController.getById));
clientsRouter.post("/", validate(createClientSchema), asyncHandler(clientsController.create));
clientsRouter.patch("/:id", validate(updateClientSchema), asyncHandler(clientsController.update));
clientsRouter.delete("/:id", validate(clientIdParamsSchema), asyncHandler(clientsController.remove));

export { clientsRouter };

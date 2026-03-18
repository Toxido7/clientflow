import { Router } from "express";
import { activityRouter } from "./activity/activity.routes.js";
import { authRouter } from "./auth/auth.routes.js";
import { clientsRouter } from "./clients/clients.routes.js";
import { dashboardRouter } from "./dashboard/dashboard.routes.js";
import { tasksRouter } from "./tasks/tasks.routes.js";
import { usersRouter } from "./users/users.routes.js";

const apiRouter = Router();

apiRouter.get("/health", (_req, res) => {
  res.status(200).json({
    success: true,
    status: "ok",
    service: "clientflow-server",
  });
});

apiRouter.use("/auth", authRouter);
apiRouter.use("/users", usersRouter);
apiRouter.use("/clients", clientsRouter);
apiRouter.use("/tasks", tasksRouter);
apiRouter.use("/activity", activityRouter);
apiRouter.use("/dashboard", dashboardRouter);

export { apiRouter };

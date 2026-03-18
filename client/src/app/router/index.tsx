import { createBrowserRouter, Navigate } from "react-router-dom";
import { AppProvider } from "@/app/providers/app-provider";
import { AppShell } from "@/components/layout/app-shell";
import { ActivityPage } from "@/features/activity/pages/activity-page";
import { ProtectedRoute } from "@/features/auth/components/protected-route";
import { PublicRoute } from "@/features/auth/components/public-route";
import { RoleRoute } from "@/features/auth/components/role-route";
import { LoginPage } from "@/features/auth/pages/login-page";
import { RegisterPage } from "@/features/auth/pages/register-page";
import { ClientDetailsPage } from "@/features/clients/pages/client-details-page";
import { ClientsPage } from "@/features/clients/pages/clients-page";
import { DashboardPage } from "@/features/dashboard/pages/dashboard-page";
import { LandingPage } from "@/features/landing/pages/landing-page";
import { SettingsPage } from "@/features/settings/pages/settings-page";
import { TaskDetailsPage } from "@/features/tasks/pages/task-details-page";
import { TasksPage } from "@/features/tasks/pages/tasks-page";
import { TeamPage } from "@/features/team/pages/team-page";
import { UsersPage } from "@/features/users/pages/users-page";

export const appRouter = createBrowserRouter([
  {
    element: <AppProvider />,
    children: [
      { path: "/", element: <LandingPage /> },
      { path: "/app", element: <Navigate to="/dashboard" replace /> },
      { path: "/app/*", element: <Navigate to="/dashboard" replace /> },
      {
        element: <PublicRoute />,
        children: [
          { path: "/login", element: <LoginPage /> },
          { path: "/register", element: <RegisterPage /> },
        ],
      },
      {
        element: <ProtectedRoute />,
        children: [
          {
            element: <AppShell />,
            children: [
              { path: "/dashboard", element: <DashboardPage /> },
              { path: "/clients", element: <ClientsPage /> },
              { path: "/clients/:clientId", element: <ClientDetailsPage /> },
              { path: "/tasks", element: <TasksPage /> },
              { path: "/tasks/:taskId", element: <TaskDetailsPage /> },
              { path: "/team", element: <TeamPage /> },
              { path: "/activity", element: <ActivityPage /> },
              { path: "/settings", element: <SettingsPage /> },
              {
                element: <RoleRoute allow={["ADMIN"]} />,
                children: [{ path: "/users", element: <UsersPage /> }],
              },
            ],
          },
        ],
      },
      { path: "*", element: <Navigate to="/dashboard" replace /> },
    ],
  },
]);

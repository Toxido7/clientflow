import {
  Activity,
  BarChart3,
  BriefcaseBusiness,
  LayoutDashboard,
  ListTodo,
  Settings,
  Users,
} from "lucide-react";

export const appName = "ClientFlow";
export const authTokenStorageKey = "clientflow.auth.token";

export const sidebarLinks = [
  { label: "Dashboard", to: "/dashboard", icon: LayoutDashboard },
  { label: "Clients", to: "/clients", icon: BriefcaseBusiness },
  { label: "Tasks", to: "/tasks", icon: ListTodo },
  { label: "Team", to: "/team", icon: Users },
  { label: "Activity", to: "/activity", icon: Activity },
  { label: "Users", to: "/users", icon: BarChart3 },
  { label: "Settings", to: "/settings", icon: Settings },
] as const;

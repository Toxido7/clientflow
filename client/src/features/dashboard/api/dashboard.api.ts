import { apiClient } from "@/lib/api";
import type { DashboardRecentActivity, DashboardStatSummary } from "@/types/dashboard";

export const dashboardApi = {
  getStats: () => apiClient.get<DashboardStatSummary>("/dashboard/stats"),
  getRecentActivity: (limit = 8) => apiClient.get<DashboardRecentActivity>(`/dashboard/activity?limit=${limit}`),
};

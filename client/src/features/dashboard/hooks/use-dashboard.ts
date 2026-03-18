import { useQuery } from "@tanstack/react-query";
import { dashboardApi } from "@/features/dashboard/api/dashboard.api";
import { dashboardQueryKeys } from "@/features/dashboard/api/dashboard-query-keys";

export function useDashboardStats() {
  return useQuery({
    queryKey: dashboardQueryKeys.stats(),
    queryFn: dashboardApi.getStats,
  });
}

export function useDashboardActivity(limit = 8) {
  return useQuery({
    queryKey: dashboardQueryKeys.activity(limit),
    queryFn: () => dashboardApi.getRecentActivity(limit),
  });
}

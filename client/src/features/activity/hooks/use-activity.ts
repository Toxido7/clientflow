import { useQuery } from "@tanstack/react-query";
import { activityApi } from "@/features/activity/api/activity.api";
import { activityQueryKeys } from "@/features/activity/api/activity-query-keys";
import type { ActivityFilters } from "@/types/activity";

export function useActivity(filters: ActivityFilters) {
  return useQuery({
    queryKey: activityQueryKeys.list(filters),
    queryFn: () => activityApi.list(filters),
  });
}

import { apiClient } from "@/lib/api";
import type { ActivityFilters, ActivityRecord } from "@/types/activity";

function buildQueryString(filters: ActivityFilters) {
  const params = new URLSearchParams();

  if (filters.limit) {
    params.set("limit", String(filters.limit));
  }

  if (filters.action) {
    params.set("action", filters.action);
  }

  if (filters.entityType) {
    params.set("entityType", filters.entityType);
  }

  const query = params.toString();
  return query ? `?${query}` : "";
}

export const activityApi = {
  list: (filters: ActivityFilters) => apiClient.get<ActivityRecord[]>(`/activity${buildQueryString(filters)}`),
};

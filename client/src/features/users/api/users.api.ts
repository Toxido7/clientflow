import { apiClient } from "@/lib/api";
import type { UserFilters, UserRecord, UserRole } from "@/types/user";

function buildQueryString(filters: UserFilters) {
  const params = new URLSearchParams();

  if (filters.search?.trim()) {
    params.set("search", filters.search.trim());
  }

  if (filters.role && filters.role !== "ALL") {
    params.set("role", filters.role);
  }

  if (filters.isActive && filters.isActive !== "ALL") {
    params.set("isActive", filters.isActive);
  }

  const query = params.toString();
  return query ? `?${query}` : "";
}

export const usersApi = {
  list: (filters: UserFilters) => apiClient.get<UserRecord[]>(`/users${buildQueryString(filters)}`),
  getById: (id: string) => apiClient.get<UserRecord>(`/users/${id}`),
  updateRole: (id: string, role: UserRole) => apiClient.patch<UserRecord>(`/users/${id}/role`, { role }),
  updateStatus: (id: string, isActive: boolean) => apiClient.patch<UserRecord>(`/users/${id}/status`, { isActive }),
};

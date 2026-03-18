import { apiClient } from "@/lib/api";
import type { ClientFilters, ClientRecord } from "@/types/client";

function buildQueryString(filters: ClientFilters) {
  const params = new URLSearchParams();

  if (filters.search?.trim()) {
    params.set("search", filters.search.trim());
  }

  if (filters.status && filters.status !== "ALL") {
    params.set("status", filters.status);
  }

  const queryString = params.toString();
  return queryString ? `?${queryString}` : "";
}

export interface ClientPayload {
  fullName: string;
  company?: string;
  email?: string;
  phone?: string;
  country?: string;
  status: "LEAD" | "ACTIVE" | "INACTIVE" | "VIP";
  notes?: string;
  assignedUserId?: string;
}

export const clientsApi = {
  list: (filters: ClientFilters) => apiClient.get<ClientRecord[]>(`/clients${buildQueryString(filters)}`),
  getById: (id: string) => apiClient.get<ClientRecord>(`/clients/${id}`),
  create: (payload: ClientPayload) => apiClient.post<ClientRecord>("/clients", payload),
  update: (id: string, payload: Partial<ClientPayload>) => apiClient.patch<ClientRecord>(`/clients/${id}`, payload),
  remove: (id: string) => apiClient.delete<{ message: string }>(`/clients/${id}`),
};

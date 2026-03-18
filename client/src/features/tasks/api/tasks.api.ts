import { apiClient } from "@/lib/api";
import type { TaskFilters, TaskRecord } from "@/types/task";

function buildQueryString(filters: TaskFilters) {
  const params = new URLSearchParams();

  if (filters.search?.trim()) {
    params.set("search", filters.search.trim());
  }

  if (filters.status && filters.status !== "ALL") {
    params.set("status", filters.status);
  }

  if (filters.priority && filters.priority !== "ALL") {
    params.set("priority", filters.priority);
  }

  if (filters.clientId && filters.clientId !== "ALL") {
    params.set("clientId", filters.clientId);
  }

  const queryString = params.toString();
  return queryString ? `?${queryString}` : "";
}

export interface TaskPayload {
  title: string;
  description?: string;
  status: "TODO" | "IN_PROGRESS" | "DONE" | "OVERDUE";
  priority: "LOW" | "MEDIUM" | "HIGH" | "URGENT";
  dueDate?: string;
  clientId: string;
  assignedToId?: string;
}

export const tasksApi = {
  list: (filters: TaskFilters) => apiClient.get<TaskRecord[]>(`/tasks${buildQueryString(filters)}`),
  getById: (id: string) => apiClient.get<TaskRecord>(`/tasks/${id}`),
  create: (payload: TaskPayload) => apiClient.post<TaskRecord>("/tasks", payload),
  update: (id: string, payload: Partial<TaskPayload>) => apiClient.patch<TaskRecord>(`/tasks/${id}`, payload),
  remove: (id: string) => apiClient.delete<{ message: string }>(`/tasks/${id}`),
};

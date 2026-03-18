import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { taskQueryKeys } from "@/features/tasks/api/task-query-keys";
import { tasksApi, type TaskPayload } from "@/features/tasks/api/tasks.api";
import type { TaskFilters } from "@/types/task";

export function useTasks(filters: TaskFilters) {
  const normalizedFilters = {
    search: filters.search?.trim() ?? "",
    status: filters.status ?? "ALL",
    priority: filters.priority ?? "ALL",
    clientId: filters.clientId ?? "ALL",
  };

  return useQuery({
    queryKey: taskQueryKeys.list(normalizedFilters),
    queryFn: () => tasksApi.list(normalizedFilters),
  });
}

export function useTask(taskId?: string) {
  return useQuery({
    queryKey: taskId ? taskQueryKeys.detail(taskId) : ["tasks", "detail", "missing-id"],
    queryFn: () => tasksApi.getById(taskId!),
    enabled: Boolean(taskId),
  });
}

export function useCreateTaskMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: TaskPayload) => tasksApi.create(payload),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: taskQueryKeys.all });
    },
  });
}

export function useUpdateTaskMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: Partial<TaskPayload> }) => tasksApi.update(id, payload),
    onSuccess: async (task) => {
      await queryClient.invalidateQueries({ queryKey: taskQueryKeys.all });
      queryClient.setQueryData(taskQueryKeys.detail(task.id), task);
    },
  });
}

export function useDeleteTaskMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => tasksApi.remove(id),
    onSuccess: async (_response, id) => {
      await queryClient.invalidateQueries({ queryKey: taskQueryKeys.all });
      queryClient.removeQueries({ queryKey: taskQueryKeys.detail(id) });
    },
  });
}

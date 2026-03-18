import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { userQueryKeys } from "@/features/users/api/user-query-keys";
import { usersApi } from "@/features/users/api/users.api";
import type { UserFilters, UserRole } from "@/types/user";

export function useUsers(filters: UserFilters) {
  const normalizedFilters = {
    search: filters.search?.trim() ?? "",
    role: filters.role ?? "ALL",
    isActive: filters.isActive ?? "ALL",
  };

  return useQuery({
    queryKey: userQueryKeys.list(normalizedFilters),
    queryFn: () => usersApi.list(normalizedFilters),
  });
}

export function useUser(userId?: string) {
  return useQuery({
    queryKey: userId ? userQueryKeys.detail(userId) : ["users", "detail", "missing-id"],
    queryFn: () => usersApi.getById(userId!),
    enabled: Boolean(userId),
  });
}

export function useUpdateUserRoleMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, role }: { id: string; role: UserRole }) => usersApi.updateRole(id, role),
    onSuccess: async (user) => {
      await queryClient.invalidateQueries({ queryKey: userQueryKeys.all });
      queryClient.setQueryData(userQueryKeys.detail(user.id), user);
    },
  });
}

export function useUpdateUserStatusMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, isActive }: { id: string; isActive: boolean }) => usersApi.updateStatus(id, isActive),
    onSuccess: async (user) => {
      await queryClient.invalidateQueries({ queryKey: userQueryKeys.all });
      queryClient.setQueryData(userQueryKeys.detail(user.id), user);
    },
  });
}

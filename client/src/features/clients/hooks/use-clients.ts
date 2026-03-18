import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { clientsApi, type ClientPayload } from "@/features/clients/api/clients.api";
import { clientQueryKeys } from "@/features/clients/api/client-query-keys";
import type { ClientFilters } from "@/types/client";

export function useClients(filters: ClientFilters) {
  const search = filters.search?.trim() ?? "";
  const status = filters.status ?? "ALL";

  return useQuery({
    queryKey: clientQueryKeys.list(search, status),
    queryFn: () => clientsApi.list({ search, status }),
  });
}

export function useClient(clientId?: string) {
  return useQuery({
    queryKey: clientId ? clientQueryKeys.detail(clientId) : ["clients", "detail", "missing-id"],
    queryFn: () => clientsApi.getById(clientId!),
    enabled: Boolean(clientId),
  });
}

export function useCreateClientMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: ClientPayload) => clientsApi.create(payload),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: clientQueryKeys.all });
    },
  });
}

export function useUpdateClientMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: Partial<ClientPayload> }) => clientsApi.update(id, payload),
    onSuccess: async (client) => {
      await queryClient.invalidateQueries({ queryKey: clientQueryKeys.all });
      queryClient.setQueryData(clientQueryKeys.detail(client.id), client);
    },
  });
}

export function useDeleteClientMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => clientsApi.remove(id),
    onSuccess: async (_response, id) => {
      await queryClient.invalidateQueries({ queryKey: clientQueryKeys.all });
      queryClient.removeQueries({ queryKey: clientQueryKeys.detail(id) });
    },
  });
}

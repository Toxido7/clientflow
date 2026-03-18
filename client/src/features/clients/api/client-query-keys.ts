export const clientQueryKeys = {
  all: ["clients"] as const,
  lists: () => [...clientQueryKeys.all, "list"] as const,
  list: (search: string, status: string) => [...clientQueryKeys.lists(), { search, status }] as const,
  details: () => [...clientQueryKeys.all, "detail"] as const,
  detail: (id: string) => [...clientQueryKeys.details(), id] as const,
};

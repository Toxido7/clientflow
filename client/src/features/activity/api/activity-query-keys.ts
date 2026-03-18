export const activityQueryKeys = {
  all: ["activity"] as const,
  list: (filters: { limit?: number; action?: string; entityType?: string }) => [...activityQueryKeys.all, filters] as const,
};

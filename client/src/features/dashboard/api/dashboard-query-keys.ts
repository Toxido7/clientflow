export const dashboardQueryKeys = {
  all: ["dashboard"] as const,
  stats: () => [...dashboardQueryKeys.all, "stats"] as const,
  activity: (limit: number) => [...dashboardQueryKeys.all, "activity", limit] as const,
};

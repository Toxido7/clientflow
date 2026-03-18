import type { ActivityRecord } from "@/types/activity";

export interface DashboardStatSummary {
  totalClients: number;
  activeClients: number;
  pendingTasks: number;
  completedTasks: number;
  overdueTasks: number;
  totalTasks: number;
  tasksByStatus: Array<{
    status: "TODO" | "IN_PROGRESS" | "DONE" | "OVERDUE";
    count: number;
  }>;
  monthlyNewClients: Array<{
    month: string;
    count: number;
  }>;
}

export type DashboardRecentActivity = ActivityRecord[];

export interface TaskListFilters {
  search?: string;
  status?: "TODO" | "IN_PROGRESS" | "DONE" | "OVERDUE";
  priority?: "LOW" | "MEDIUM" | "HIGH" | "URGENT";
  assignedToId?: string;
  clientId?: string;
}

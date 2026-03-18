export type TaskStatus = "TODO" | "IN_PROGRESS" | "DONE" | "OVERDUE";
export type TaskPriority = "LOW" | "MEDIUM" | "HIGH" | "URGENT";

export interface TaskUserSummary {
  id: string;
  name: string;
  email: string;
  role: "ADMIN" | "STAFF";
}

export interface TaskClientSummary {
  id: string;
  fullName: string;
  company: string | null;
  status: "LEAD" | "ACTIVE" | "INACTIVE" | "VIP";
}

export interface TaskRecord {
  id: string;
  title: string;
  description: string | null;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate: string | null;
  clientId: string;
  assignedToId: string | null;
  createdById: string;
  createdAt: string;
  updatedAt: string;
  assignedTo: TaskUserSummary | null;
  createdBy: TaskUserSummary;
  client: TaskClientSummary;
}

export interface TaskFilters {
  search?: string;
  status?: TaskStatus | "ALL";
  priority?: TaskPriority | "ALL";
  clientId?: string | "ALL";
}

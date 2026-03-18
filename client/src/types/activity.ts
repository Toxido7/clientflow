export interface ActivityUserSummary {
  id: string;
  name: string;
  email: string;
  role: "ADMIN" | "STAFF";
}

export interface ActivityRecord {
  id: string;
  action: string;
  entityType: string;
  entityId: string;
  message: string;
  userId: string;
  createdAt: string;
  user: ActivityUserSummary;
}

export interface ActivityFilters {
  limit?: number;
  action?: string;
  entityType?: string;
}

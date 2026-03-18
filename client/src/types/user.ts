export type UserRole = "ADMIN" | "STAFF";

export interface UserRecord {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  _count: {
    assignedClients: number;
    assignedTasks: number;
  };
}

export interface UserFilters {
  search?: string;
  role?: UserRole | "ALL";
  isActive?: "ALL" | "true" | "false";
}

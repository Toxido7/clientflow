export type ClientStatus = "LEAD" | "ACTIVE" | "INACTIVE" | "VIP";

export interface ClientUserSummary {
  id: string;
  name: string;
  email: string;
  role: "ADMIN" | "STAFF";
}

export interface ClientRecord {
  id: string;
  fullName: string;
  company: string | null;
  email: string | null;
  phone: string | null;
  country: string | null;
  status: ClientStatus;
  notes: string | null;
  assignedUserId: string | null;
  createdById: string;
  createdAt: string;
  updatedAt: string;
  assignedUser: ClientUserSummary | null;
  createdBy: ClientUserSummary;
  _count: {
    tasks: number;
  };
}

export interface ClientFilters {
  search?: string;
  status?: ClientStatus | "ALL";
}

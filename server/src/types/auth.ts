export type UserRole = "ADMIN" | "STAFF";

export interface AuthUser {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  isActive: boolean;
}

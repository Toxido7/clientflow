export interface UserListFilters {
  search?: string;
  role?: "ADMIN" | "STAFF";
  isActive?: boolean;
}

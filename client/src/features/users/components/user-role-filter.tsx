import type { UserRole } from "@/types/user";

interface UserRoleFilterProps {
  value: UserRole | "ALL";
  onChange: (value: UserRole | "ALL") => void;
}

export function UserRoleFilter({ value, onChange }: UserRoleFilterProps) {
  return (
    <select
      className="h-10 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none focus-visible:ring-2 focus-visible:ring-slate-300"
      value={value}
      onChange={(event) => onChange(event.target.value as UserRole | "ALL")}
    >
      <option value="ALL">All Roles</option>
      <option value="ADMIN">Admin</option>
      <option value="STAFF">Staff</option>
    </select>
  );
}

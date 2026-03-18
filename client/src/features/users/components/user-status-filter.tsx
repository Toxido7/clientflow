interface UserStatusFilterProps {
  value: "ALL" | "true" | "false";
  onChange: (value: "ALL" | "true" | "false") => void;
}

export function UserStatusFilter({ value, onChange }: UserStatusFilterProps) {
  return (
    <select
      className="h-10 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none focus-visible:ring-2 focus-visible:ring-slate-300"
      value={value}
      onChange={(event) => onChange(event.target.value as "ALL" | "true" | "false")}
    >
      <option value="ALL">All Statuses</option>
      <option value="true">Active</option>
      <option value="false">Inactive</option>
    </select>
  );
}

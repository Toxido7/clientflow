import type { ClientStatus } from "@/types/client";

interface ClientStatusFilterProps {
  value: ClientStatus | "ALL";
  onChange: (value: ClientStatus | "ALL") => void;
}

const statusOptions: Array<ClientStatus | "ALL"> = ["ALL", "LEAD", "ACTIVE", "INACTIVE", "VIP"];

export function ClientStatusFilter({ value, onChange }: ClientStatusFilterProps) {
  return (
    <select
      className="h-10 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none focus-visible:ring-2 focus-visible:ring-slate-300"
      value={value}
      onChange={(event) => onChange(event.target.value as ClientStatus | "ALL")}
    >
      {statusOptions.map((status) => (
        <option key={status} value={status}>
          {status === "ALL" ? "All Statuses" : status.replace(/_/g, " ")}
        </option>
      ))}
    </select>
  );
}

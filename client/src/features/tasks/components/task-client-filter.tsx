import type { ClientRecord } from "@/types/client";

interface TaskClientFilterProps {
  value: string;
  clients: ClientRecord[];
  onChange: (value: string) => void;
}

export function TaskClientFilter({ value, clients, onChange }: TaskClientFilterProps) {
  return (
    <select
      className="h-10 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none focus-visible:ring-2 focus-visible:ring-slate-300"
      value={value}
      onChange={(event) => onChange(event.target.value)}
    >
      <option value="ALL">All Clients</option>
      {clients.map((client) => (
        <option key={client.id} value={client.id}>
          {client.fullName}
        </option>
      ))}
    </select>
  );
}

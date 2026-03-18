import type { TaskStatus } from "@/types/task";

interface TaskStatusFilterProps {
  value: TaskStatus | "ALL";
  onChange: (value: TaskStatus | "ALL") => void;
}

const statusOptions: Array<TaskStatus | "ALL"> = ["ALL", "TODO", "IN_PROGRESS", "DONE", "OVERDUE"];

export function TaskStatusFilter({ value, onChange }: TaskStatusFilterProps) {
  return (
    <select
      className="h-10 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none focus-visible:ring-2 focus-visible:ring-slate-300"
      value={value}
      onChange={(event) => onChange(event.target.value as TaskStatus | "ALL")}
    >
      {statusOptions.map((status) => (
        <option key={status} value={status}>
          {status === "ALL" ? "All Statuses" : status.replace(/_/g, " ")}
        </option>
      ))}
    </select>
  );
}

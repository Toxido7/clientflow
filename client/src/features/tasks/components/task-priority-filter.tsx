import type { TaskPriority } from "@/types/task";

interface TaskPriorityFilterProps {
  value: TaskPriority | "ALL";
  onChange: (value: TaskPriority | "ALL") => void;
}

const priorityOptions: Array<TaskPriority | "ALL"> = ["ALL", "LOW", "MEDIUM", "HIGH", "URGENT"];

export function TaskPriorityFilter({ value, onChange }: TaskPriorityFilterProps) {
  return (
    <select
      className="h-10 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none focus-visible:ring-2 focus-visible:ring-slate-300"
      value={value}
      onChange={(event) => onChange(event.target.value as TaskPriority | "ALL")}
    >
      {priorityOptions.map((priority) => (
        <option key={priority} value={priority}>
          {priority === "ALL" ? "All Priorities" : priority}
        </option>
      ))}
    </select>
  );
}

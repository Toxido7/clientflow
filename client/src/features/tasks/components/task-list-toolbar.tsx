import { SearchInput } from "@/components/shared/search-input";
import { TaskClientFilter } from "@/features/tasks/components/task-client-filter";
import { TaskPriorityFilter } from "@/features/tasks/components/task-priority-filter";
import { TaskStatusFilter } from "@/features/tasks/components/task-status-filter";
import type { ClientRecord } from "@/types/client";
import type { TaskPriority, TaskStatus } from "@/types/task";

interface TaskListToolbarProps {
  search: string;
  status: TaskStatus | "ALL";
  priority: TaskPriority | "ALL";
  clientId: string;
  clients: ClientRecord[];
  onSearchChange: (value: string) => void;
  onStatusChange: (value: TaskStatus | "ALL") => void;
  onPriorityChange: (value: TaskPriority | "ALL") => void;
  onClientChange: (value: string) => void;
}

export function TaskListToolbar({
  search,
  status,
  priority,
  clientId,
  clients,
  onSearchChange,
  onStatusChange,
  onPriorityChange,
  onClientChange,
}: TaskListToolbarProps) {
  return (
    <div className="surface-card-muted flex flex-col gap-3 p-4 xl:flex-row xl:items-center xl:justify-between">
      <SearchInput placeholder="Search tasks..." value={search} onChange={onSearchChange} className="max-w-md" />
      <div className="flex flex-col gap-3 sm:flex-row">
        <TaskStatusFilter value={status} onChange={onStatusChange} />
        <TaskPriorityFilter value={priority} onChange={onPriorityChange} />
        <TaskClientFilter value={clientId} clients={clients} onChange={onClientChange} />
      </div>
    </div>
  );
}

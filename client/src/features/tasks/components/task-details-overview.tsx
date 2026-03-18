import { PriorityBadge } from "@/components/shared/priority-badge";
import { StatusBadge } from "@/components/shared/status-badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { TaskRecord } from "@/types/task";

export function TaskDetailsOverview({ task }: { task: TaskRecord }) {
  return (
    <Card>
      <CardHeader className="space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-2.5">
            <CardTitle>{task.title}</CardTitle>
            <CardDescription>{task.client.fullName}</CardDescription>
          </div>
          <div className="flex gap-2">
            <StatusBadge status={task.status} />
            <PriorityBadge priority={task.priority} />
          </div>
        </div>
      </CardHeader>
      <CardContent className="grid gap-5 pt-1 md:grid-cols-2">
        <div className="space-y-1.5">
          <p className="text-xs uppercase tracking-[0.15em] text-slate-400">Due Date</p>
          <p className="text-sm text-slate-700">{task.dueDate ? new Date(task.dueDate).toLocaleDateString() : "No due date set"}</p>
        </div>
        <div className="space-y-1.5">
          <p className="text-xs uppercase tracking-[0.15em] text-slate-400">Assigned Staff</p>
          <p className="text-sm text-slate-700">{task.assignedTo?.name ?? "Unassigned"}</p>
        </div>
      </CardContent>
    </Card>
  );
}

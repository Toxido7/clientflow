import { Link } from "react-router-dom";
import { StatusBadge } from "@/components/shared/status-badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { TaskRecord } from "@/types/task";

function formatDueDate(value: string | null) {
  return value ? new Date(value).toLocaleDateString() : "No due date";
}

export function UpcomingTasksCard({ tasks, isLoading = false }: { tasks: TaskRecord[]; isLoading?: boolean }) {
  return (
    <Card className="overflow-hidden">
      <CardHeader className="border-b border-slate-100/90 bg-slate-50/70 pb-6 pt-8">
        <CardTitle>Upcoming Tasks</CardTitle>
        <CardDescription>The nearest due work items that still need attention.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 px-6 pb-6 pt-7 md:px-7 md:pb-7 md:pt-8">
        {isLoading ? (
          <div className="surface-card-muted px-5 py-9 text-sm text-slate-500">Loading upcoming tasks...</div>
        ) : tasks.length > 0 ? (
          tasks.map((task) => (
            <Link
              key={task.id}
              to={`/tasks/${task.id}`}
              className="flex items-center justify-between gap-4 rounded-[22px] border border-slate-200/80 bg-slate-50/75 px-5 py-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:bg-white"
            >
              <div className="space-y-1.5">
                <p className="text-sm font-semibold tracking-[-0.02em] text-slate-950">{task.title}</p>
                <p className="text-xs uppercase tracking-[0.14em] text-slate-400">
                  {task.client.fullName} / {formatDueDate(task.dueDate)}
                </p>
              </div>
              <StatusBadge status={task.status} />
            </Link>
          ))
        ) : (
          <div className="surface-card-muted px-5 py-9 text-sm text-slate-500">No upcoming tasks to show.</div>
        )}
      </CardContent>
    </Card>
  );
}

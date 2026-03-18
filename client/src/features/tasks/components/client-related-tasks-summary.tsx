import { Link } from "react-router-dom";
import { StatusBadge } from "@/components/shared/status-badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useTasks } from "@/features/tasks/hooks/use-tasks";

export function ClientRelatedTasksSummary({ clientId }: { clientId: string }) {
  const tasksQuery = useTasks({
    search: "",
    status: "ALL",
    priority: "ALL",
    clientId,
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle>Related Tasks</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {tasksQuery.isLoading ? <p className="text-sm text-slate-500">Loading related tasks...</p> : null}
        {tasksQuery.isError ? <p className="text-sm text-rose-600">Could not load related tasks right now.</p> : null}
        {tasksQuery.data?.slice(0, 5).map((task) => (
          <Link
            key={task.id}
            to={`/tasks/${task.id}`}
            className="flex items-center justify-between rounded-2xl border border-slate-100 bg-slate-50 px-4 py-3 transition hover:border-slate-200 hover:bg-white"
          >
            <div className="space-y-1">
              <p className="text-sm font-medium text-slate-900">{task.title}</p>
              <p className="text-xs text-slate-500">{task.dueDate ? new Date(task.dueDate).toLocaleDateString() : "No due date"}</p>
            </div>
            <StatusBadge status={task.status} />
          </Link>
        ))}
        {tasksQuery.data && tasksQuery.data.length === 0 ? <p className="text-sm text-slate-500">No tasks are linked to this client yet.</p> : null}
      </CardContent>
    </Card>
  );
}

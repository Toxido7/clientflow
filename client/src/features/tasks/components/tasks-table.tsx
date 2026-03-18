import { Pencil, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { PriorityBadge } from "@/components/shared/priority-badge";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { TaskRecord } from "@/types/task";

interface TasksTableProps {
  tasks: TaskRecord[];
  onEdit: (task: TaskRecord) => void;
  onDelete: (task: TaskRecord) => void;
}

function formatDueDate(value: string | null) {
  return value ? new Date(value).toLocaleDateString() : "No due date";
}

export function TasksTable({ tasks, onEdit, onDelete }: TasksTableProps) {
  return (
    <>
      <Card className="hidden overflow-hidden md:block">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200/80">
            <thead className="bg-slate-50/85">
              <tr className="text-left text-xs uppercase tracking-[0.16em] text-slate-400">
                <th className="px-6 py-4 font-medium">Task</th>
                <th className="px-6 py-4 font-medium">Client</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium">Priority</th>
                <th className="px-6 py-4 font-medium">Due Date</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100/90 bg-white">
              {tasks.map((task) => (
                <tr key={task.id} className="transition-all duration-200 hover:bg-slate-50/80">
                  <td className="px-6 py-5">
                    <div className="space-y-1">
                      <Link className="font-semibold tracking-[-0.02em] text-slate-950 hover:text-blue-700" to={`/tasks/${task.id}`}>
                        {task.title}
                      </Link>
                      <p className="line-clamp-2 text-sm text-slate-500">{task.description ?? "No description provided"}</p>
                    </div>
                  </td>
                  <td className="px-6 py-5 text-sm text-slate-500">{task.client.fullName}</td>
                  <td className="px-6 py-5">
                    <StatusBadge status={task.status} />
                  </td>
                  <td className="px-6 py-5">
                    <PriorityBadge priority={task.priority} />
                  </td>
                  <td className="px-6 py-5 text-sm text-slate-500">{formatDueDate(task.dueDate)}</td>
                  <td className="px-6 py-5">
                    <div className="flex justify-end gap-2">
                      <Button asChild variant="outline" size="sm">
                        <Link to={`/tasks/${task.id}`}>View</Link>
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => onEdit(task)}>
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => onDelete(task)}>
                        <Trash2 className="h-4 w-4 text-rose-600" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <div className="grid gap-4 md:hidden">
        {tasks.map((task) => (
          <Card key={task.id}>
            <CardContent className="space-y-4 p-5">
              <div className="space-y-2">
                <div className="flex items-start justify-between gap-3">
                  <Link className="text-base font-semibold tracking-[-0.03em] text-slate-950 hover:text-blue-700" to={`/tasks/${task.id}`}>
                    {task.title}
                  </Link>
                  <StatusBadge status={task.status} />
                </div>
                <p className="text-sm text-slate-500">{task.client.fullName}</p>
              </div>
              <p className="text-sm text-slate-500">{task.description ?? "No description provided"}</p>
              <div className="flex items-center justify-between">
                <PriorityBadge priority={task.priority} />
                <span className="text-sm text-slate-500">{formatDueDate(task.dueDate)}</span>
              </div>
              <div className="flex gap-2">
                <Button asChild variant="outline" size="sm">
                  <Link to={`/tasks/${task.id}`}>View</Link>
                </Button>
                <Button variant="ghost" size="sm" onClick={() => onEdit(task)}>
                  Edit
                </Button>
                <Button variant="ghost" size="sm" className="text-rose-600" onClick={() => onDelete(task)}>
                  Delete
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </>
  );
}

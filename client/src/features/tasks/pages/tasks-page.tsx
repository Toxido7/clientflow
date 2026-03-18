import { startTransition, useDeferredValue, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/shared/empty-state";
import { LoadingSpinner } from "@/components/shared/loading-spinner";
import { PageHeader } from "@/components/shared/page-header";
import { useClients } from "@/features/clients/hooks/use-clients";
import { TaskDeleteDialog } from "@/features/tasks/components/task-delete-dialog";
import { TaskFormDialog } from "@/features/tasks/components/task-form-dialog";
import { TaskListToolbar } from "@/features/tasks/components/task-list-toolbar";
import { TasksTable } from "@/features/tasks/components/tasks-table";
import { useTasks } from "@/features/tasks/hooks/use-tasks";
import type { TaskPriority, TaskRecord, TaskStatus } from "@/types/task";

export function TasksPage() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<TaskStatus | "ALL">("ALL");
  const [priority, setPriority] = useState<TaskPriority | "ALL">("ALL");
  const [clientId, setClientId] = useState("ALL");
  const [isCreateOpen, setCreateOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<TaskRecord | null>(null);
  const [deletingTask, setDeletingTask] = useState<TaskRecord | null>(null);
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);
  const deferredSearch = useDeferredValue(search);
  const clientsQuery = useClients({ search: "", status: "ALL" });
  const filters = useMemo(
    () => ({
      search: deferredSearch,
      status,
      priority,
      clientId,
    }),
    [clientId, deferredSearch, priority, status],
  );
  const tasksQuery = useTasks(filters);

  return (
    <div className="space-y-8">
      <PageHeader
        title="Tasks"
        description="Coordinate delivery work, track due dates, and keep tasks tied to client relationships."
        action={<Button onClick={() => setCreateOpen(true)}>Add Task</Button>}
      />
      {feedbackMessage ? <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">{feedbackMessage}</div> : null}
      <div className="space-y-5">
        <TaskListToolbar
          search={search}
          status={status}
          priority={priority}
          clientId={clientId}
          clients={clientsQuery.data ?? []}
          onSearchChange={(value) => startTransition(() => setSearch(value))}
          onStatusChange={setStatus}
          onPriorityChange={setPriority}
          onClientChange={setClientId}
        />

        {tasksQuery.isLoading ? (
          <div className="flex min-h-[240px] items-center justify-center">
            <LoadingSpinner />
          </div>
        ) : null}

        {tasksQuery.isError ? (
          <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
            We could not load the task list right now. Please try again.
          </div>
        ) : null}

        {tasksQuery.data && tasksQuery.data.length > 0 ? (
          <TasksTable tasks={tasksQuery.data} onEdit={setEditingTask} onDelete={setDeletingTask} />
        ) : null}

        {tasksQuery.data && tasksQuery.data.length === 0 ? (
          <EmptyState title="No tasks found" description="Adjust the filters or create a new task to start organizing client work." />
        ) : null}
      </div>

      <TaskFormDialog open={isCreateOpen} onOpenChange={setCreateOpen} onSuccess={setFeedbackMessage} />
      <TaskFormDialog
        open={Boolean(editingTask)}
        onOpenChange={(open) => {
          if (!open) setEditingTask(null);
        }}
        task={editingTask ?? undefined}
        onSuccess={(message) => {
          setFeedbackMessage(message);
          setEditingTask(null);
        }}
      />
      <TaskDeleteDialog
        task={deletingTask}
        open={Boolean(deletingTask)}
        onOpenChange={(open) => {
          if (!open) setDeletingTask(null);
        }}
        onSuccess={(message) => {
          setFeedbackMessage(message);
          setDeletingTask(null);
        }}
      />
    </div>
  );
}

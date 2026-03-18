import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/shared/empty-state";
import { LoadingSpinner } from "@/components/shared/loading-spinner";
import { PageHeader } from "@/components/shared/page-header";
import { TaskDeleteDialog } from "@/features/tasks/components/task-delete-dialog";
import { TaskDescriptionCard } from "@/features/tasks/components/task-description-card";
import { TaskDetailsOverview } from "@/features/tasks/components/task-details-overview";
import { TaskFormDialog } from "@/features/tasks/components/task-form-dialog";
import { TaskMetadataCard } from "@/features/tasks/components/task-metadata-card";
import { useTask } from "@/features/tasks/hooks/use-tasks";

export function TaskDetailsPage() {
  const navigate = useNavigate();
  const { taskId } = useParams();
  const [isEditOpen, setEditOpen] = useState(false);
  const [isDeleteOpen, setDeleteOpen] = useState(false);
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);
  const taskQuery = useTask(taskId);

  if (taskQuery.isLoading) {
    return (
      <div className="flex min-h-[320px] items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  if (taskQuery.isError || !taskQuery.data) {
    return <EmptyState title="Task not found" description="The task could not be loaded or may have been removed." />;
  }

  const task = taskQuery.data;

  return (
    <div className="space-y-8">
      <PageHeader
        title="Task Details"
        description="Review workflow status, priority, due date, ownership, and linked client context."
        action={
          <div className="flex gap-3">
            <Button variant="outline" onClick={() => setEditOpen(true)}>
              Edit Task
            </Button>
            <Button className="bg-rose-600 hover:bg-rose-700" onClick={() => setDeleteOpen(true)}>
              Delete
            </Button>
          </div>
        }
      />
      {feedbackMessage ? <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">{feedbackMessage}</div> : null}
      <div className="grid gap-7 xl:grid-cols-[1.4fr_0.8fr]">
        <div className="space-y-7">
          <TaskDetailsOverview task={task} />
          <TaskDescriptionCard description={task.description} />
        </div>
        <div className="space-y-7">
          <TaskMetadataCard task={task} />
        </div>
      </div>
      <TaskFormDialog open={isEditOpen} onOpenChange={setEditOpen} task={task} onSuccess={setFeedbackMessage} />
      <TaskDeleteDialog
        task={task}
        open={isDeleteOpen}
        onOpenChange={setDeleteOpen}
        onSuccess={() => {
          navigate("/tasks", { replace: true });
        }}
      />
    </div>
  );
}

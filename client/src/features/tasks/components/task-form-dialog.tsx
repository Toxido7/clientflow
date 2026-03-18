import type { ReactNode } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ApiError } from "@/lib/api";
import { useClients } from "@/features/clients/hooks/use-clients";
import { TaskForm } from "@/features/tasks/components/task-form";
import { useCreateTaskMutation, useUpdateTaskMutation } from "@/features/tasks/hooks/use-tasks";
import type { TaskFormValues } from "@/features/tasks/schemas/task.schema";
import type { TaskRecord } from "@/types/task";

interface TaskFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  trigger?: ReactNode;
  task?: TaskRecord;
  onSuccess?: (message: string) => void;
}

export function TaskFormDialog({ open, onOpenChange, trigger, task, onSuccess }: TaskFormDialogProps) {
  const clientsQuery = useClients({ search: "", status: "ALL" });
  const createMutation = useCreateTaskMutation();
  const updateMutation = useUpdateTaskMutation();
  const isEditing = Boolean(task);
  const activeMutation = isEditing ? updateMutation : createMutation;
  const apiError = activeMutation.error instanceof ApiError ? activeMutation.error.message : null;

  async function handleSubmit(values: TaskFormValues) {
    if (task) {
      await updateMutation.mutateAsync({
        id: task.id,
        payload: values,
      });
      onOpenChange(false);
      onSuccess?.(`Updated ${values.title} successfully.`);
      return;
    }

    await createMutation.mutateAsync(values);
    onOpenChange(false);
    onSuccess?.(`Added ${values.title} successfully.`);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {trigger ? <DialogTrigger asChild>{trigger}</DialogTrigger> : null}
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>{isEditing ? "Edit Task" : "Add Task"}</DialogTitle>
          <DialogDescription>
            {isEditing ? "Update the task workflow, due date, and linked client." : "Create a new task and attach it to a client workflow."}
          </DialogDescription>
        </DialogHeader>
        {apiError ? <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{apiError}</div> : null}
        {clientsQuery.isLoading ? (
          <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-6 text-sm text-slate-500">Loading available clients...</div>
        ) : null}
        {clientsQuery.data ? (
          <TaskForm
            clients={clientsQuery.data}
            initialValues={task}
            isSubmitting={activeMutation.isPending}
            submitLabel={isEditing ? "Save Changes" : "Create Task"}
            onSubmit={handleSubmit}
          />
        ) : null}
      </DialogContent>
    </Dialog>
  );
}

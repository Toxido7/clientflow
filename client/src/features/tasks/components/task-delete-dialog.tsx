import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ApiError } from "@/lib/api";
import { useDeleteTaskMutation } from "@/features/tasks/hooks/use-tasks";
import type { TaskRecord } from "@/types/task";

interface TaskDeleteDialogProps {
  task: TaskRecord | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess?: (message: string) => void;
}

export function TaskDeleteDialog({ task, open, onOpenChange, onSuccess }: TaskDeleteDialogProps) {
  const deleteMutation = useDeleteTaskMutation();
  const apiError = deleteMutation.error instanceof ApiError ? deleteMutation.error.message : null;

  async function handleDelete() {
    if (!task) return;

    await deleteMutation.mutateAsync(task.id);
    onOpenChange(false);
    onSuccess?.(`Deleted ${task.title} successfully.`);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Delete Task</DialogTitle>
          <DialogDescription>This will permanently remove the task from the workflow.</DialogDescription>
        </DialogHeader>
        {apiError ? <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{apiError}</div> : null}
        <div className="flex justify-end gap-3">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button className="bg-rose-600 hover:bg-rose-700" disabled={deleteMutation.isPending} onClick={handleDelete}>
            {deleteMutation.isPending ? "Deleting..." : "Delete Task"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

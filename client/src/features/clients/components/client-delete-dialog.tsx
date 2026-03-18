import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ApiError } from "@/lib/api";
import { useDeleteClientMutation } from "@/features/clients/hooks/use-clients";
import type { ClientRecord } from "@/types/client";

interface ClientDeleteDialogProps {
  client: ClientRecord | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess?: (message: string) => void;
}

export function ClientDeleteDialog({ client, open, onOpenChange, onSuccess }: ClientDeleteDialogProps) {
  const deleteMutation = useDeleteClientMutation();
  const apiError = deleteMutation.error instanceof ApiError ? deleteMutation.error.message : null;

  async function handleDelete() {
    if (!client) return;

    await deleteMutation.mutateAsync(client.id);
    onOpenChange(false);
    onSuccess?.(`Deleted ${client.fullName} successfully.`);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Delete Client</DialogTitle>
          <DialogDescription>This action will permanently remove the client record from your workspace.</DialogDescription>
        </DialogHeader>
        {apiError ? <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{apiError}</div> : null}
        <div className="flex justify-end gap-3">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button className="bg-rose-600 hover:bg-rose-700" disabled={deleteMutation.isPending} onClick={handleDelete}>
            {deleteMutation.isPending ? "Deleting..." : "Delete Client"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

import type { ReactNode } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ApiError } from "@/lib/api";
import { ClientForm } from "@/features/clients/components/client-form";
import { useCreateClientMutation, useUpdateClientMutation } from "@/features/clients/hooks/use-clients";
import type { ClientFormValues } from "@/features/clients/schemas/client.schema";
import type { ClientRecord } from "@/types/client";

interface ClientFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  trigger?: ReactNode;
  client?: ClientRecord;
  onSuccess?: (message: string) => void;
}

export function ClientFormDialog({ open, onOpenChange, trigger, client, onSuccess }: ClientFormDialogProps) {
  const createMutation = useCreateClientMutation();
  const updateMutation = useUpdateClientMutation();
  const isEditing = Boolean(client);
  const activeMutation = isEditing ? updateMutation : createMutation;
  const apiError = activeMutation.error instanceof ApiError ? activeMutation.error.message : null;

  async function handleSubmit(values: ClientFormValues) {
    if (client) {
      await updateMutation.mutateAsync({
        id: client.id,
        payload: values,
      });
      onOpenChange(false);
      onSuccess?.(`Updated ${values.fullName} successfully.`);
      return;
    }

    await createMutation.mutateAsync(values);
    onOpenChange(false);
    onSuccess?.(`Added ${values.fullName} successfully.`);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {trigger ? <DialogTrigger asChild>{trigger}</DialogTrigger> : null}
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>{isEditing ? "Edit Client" : "Add Client"}</DialogTitle>
          <DialogDescription>
            {isEditing ? "Update the client profile and relationship details." : "Create a new client record in your workspace."}
          </DialogDescription>
        </DialogHeader>
        {apiError ? <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{apiError}</div> : null}
        <ClientForm
          initialValues={client}
          isSubmitting={activeMutation.isPending}
          submitLabel={isEditing ? "Save Changes" : "Create Client"}
          onSubmit={handleSubmit}
        />
      </DialogContent>
    </Dialog>
  );
}

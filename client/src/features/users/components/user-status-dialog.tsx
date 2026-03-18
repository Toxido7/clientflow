import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useAuth } from "@/features/auth/hooks/use-auth";
import { ApiError } from "@/lib/api";
import { useUpdateUserStatusMutation } from "@/features/users/hooks/use-users";
import type { UserRecord } from "@/types/user";

interface UserStatusDialogProps {
  user: UserRecord | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess?: (message: string) => void;
}

export function UserStatusDialog({ user, open, onOpenChange, onSuccess }: UserStatusDialogProps) {
  const { user: currentUser } = useAuth();
  const updateStatusMutation = useUpdateUserStatusMutation();
  const apiError = updateStatusMutation.error instanceof ApiError ? updateStatusMutation.error.message : null;
  const isSelfDeactivation = currentUser?.id === user?.id && user?.isActive;

  async function handleSubmit() {
    if (!user || isSelfDeactivation) return;

    const nextStatus = !user.isActive;
    await updateStatusMutation.mutateAsync({
      id: user.id,
      isActive: nextStatus,
    });
    onOpenChange(false);
    onSuccess?.(`${nextStatus ? "Activated" : "Deactivated"} ${user.name}.`);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{user?.isActive ? "Deactivate User" : "Activate User"}</DialogTitle>
          <DialogDescription>
            {user?.isActive
              ? "This user will no longer be able to sign in until reactivated."
              : "This user will regain access to the workspace."}
          </DialogDescription>
        </DialogHeader>
        {apiError ? <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{apiError}</div> : null}
        {isSelfDeactivation ? (
          <div className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-700">
            You cannot deactivate your own account.
          </div>
        ) : null}
        <div className="flex justify-end gap-3">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button disabled={updateStatusMutation.isPending || isSelfDeactivation} onClick={handleSubmit}>
            {updateStatusMutation.isPending ? "Saving..." : user?.isActive ? "Deactivate" : "Activate"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

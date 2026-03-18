import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useAuth } from "@/features/auth/hooks/use-auth";
import { ApiError } from "@/lib/api";
import { useUpdateUserRoleMutation } from "@/features/users/hooks/use-users";
import type { UserRecord, UserRole } from "@/types/user";

interface UserRoleDialogProps {
  user: UserRecord | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess?: (message: string) => void;
}

export function UserRoleDialog({ user, open, onOpenChange, onSuccess }: UserRoleDialogProps) {
  const { user: currentUser } = useAuth();
  const [role, setRole] = useState<UserRole>("STAFF");
  const updateRoleMutation = useUpdateUserRoleMutation();
  const apiError = updateRoleMutation.error instanceof ApiError ? updateRoleMutation.error.message : null;
  const isSelfAdmin = currentUser?.id === user?.id && currentUser?.role === "ADMIN";

  async function handleSubmit() {
    if (!user) return;

    await updateRoleMutation.mutateAsync({
      id: user.id,
      role,
    });
    onOpenChange(false);
    onSuccess?.(`Updated ${user.name}'s role to ${role}.`);
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (nextOpen && user) {
          setRole(user.role);
        }
        onOpenChange(nextOpen);
      }}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Change User Role</DialogTitle>
          <DialogDescription>Adjust role access for this user. Admin rights grant access to management actions.</DialogDescription>
        </DialogHeader>
        {apiError ? <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{apiError}</div> : null}
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700" htmlFor="role">
            Role
          </label>
          <select
            id="role"
            className="h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none focus-visible:ring-2 focus-visible:ring-slate-300"
            value={role}
            onChange={(event) => setRole(event.target.value as UserRole)}
          >
            <option value="ADMIN">Admin</option>
            <option value="STAFF" disabled={isSelfAdmin}>
              Staff
            </option>
          </select>
          {isSelfAdmin ? <p className="text-xs text-slate-400">Your own admin role cannot be removed from this screen.</p> : null}
        </div>
        <div className="flex justify-end gap-3">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button disabled={updateRoleMutation.isPending} onClick={handleSubmit}>
            {updateRoleMutation.isPending ? "Saving..." : "Save Role"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

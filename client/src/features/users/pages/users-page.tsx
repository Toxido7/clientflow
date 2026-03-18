import { useState } from "react";
import { EmptyState } from "@/components/shared/empty-state";
import { LoadingSpinner } from "@/components/shared/loading-spinner";
import { PageHeader } from "@/components/shared/page-header";
import { SearchInput } from "@/components/shared/search-input";
import { UserRoleDialog } from "@/features/users/components/user-role-dialog";
import { UserRoleFilter } from "@/features/users/components/user-role-filter";
import { UserStatusDialog } from "@/features/users/components/user-status-dialog";
import { UserStatusFilter } from "@/features/users/components/user-status-filter";
import { UsersAdminTable } from "@/features/users/components/users-admin-table";
import { useUsers } from "@/features/users/hooks/use-users";
import type { UserRecord, UserRole } from "@/types/user";

export function UsersPage() {
  const [search, setSearch] = useState("");
  const [role, setRole] = useState<UserRole | "ALL">("ALL");
  const [isActive, setIsActive] = useState<"ALL" | "true" | "false">("ALL");
  const [roleUser, setRoleUser] = useState<UserRecord | null>(null);
  const [statusUser, setStatusUser] = useState<UserRecord | null>(null);
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);
  const usersQuery = useUsers({
    search,
    role,
    isActive,
  });

  return (
    <div className="space-y-8">
      <PageHeader title="Users" description="Manage workspace access, role assignments, and account status controls." />
      {feedbackMessage ? <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">{feedbackMessage}</div> : null}
      <div className="space-y-5">
        <div className="surface-card-muted flex flex-col gap-3 p-4 xl:flex-row xl:items-center xl:justify-between">
          <SearchInput placeholder="Search users..." value={search} onChange={setSearch} className="max-w-md" />
          <div className="flex flex-col gap-3 sm:flex-row">
            <UserRoleFilter value={role} onChange={setRole} />
            <UserStatusFilter value={isActive} onChange={setIsActive} />
          </div>
        </div>

        {usersQuery.isLoading ? (
          <div className="flex min-h-[240px] items-center justify-center">
            <LoadingSpinner />
          </div>
        ) : null}

        {usersQuery.isError ? (
          <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
            We could not load users right now. Please try again.
          </div>
        ) : null}

        {usersQuery.data && usersQuery.data.length > 0 ? (
          <UsersAdminTable users={usersQuery.data} onChangeRole={setRoleUser} onToggleStatus={setStatusUser} />
        ) : null}
        {usersQuery.data && usersQuery.data.length === 0 ? (
          <EmptyState title="No users found" description="Adjust the filters or create more accounts later as your team grows." />
        ) : null}
      </div>

      <UserRoleDialog
        user={roleUser}
        open={Boolean(roleUser)}
        onOpenChange={(open) => {
          if (!open) setRoleUser(null);
        }}
        onSuccess={(message) => {
          setFeedbackMessage(message);
          setRoleUser(null);
        }}
      />
      <UserStatusDialog
        user={statusUser}
        open={Boolean(statusUser)}
        onOpenChange={(open) => {
          if (!open) setStatusUser(null);
        }}
        onSuccess={(message) => {
          setFeedbackMessage(message);
          setStatusUser(null);
        }}
      />
    </div>
  );
}

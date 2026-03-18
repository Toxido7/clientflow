import { useState } from "react";
import { EmptyState } from "@/components/shared/empty-state";
import { LoadingSpinner } from "@/components/shared/loading-spinner";
import { PageHeader } from "@/components/shared/page-header";
import { SearchInput } from "@/components/shared/search-input";
import { TeamMembersList } from "@/features/users/components/team-members-list";
import { useUsers } from "@/features/users/hooks/use-users";

export function TeamPage() {
  const [search, setSearch] = useState("");
  const usersQuery = useUsers({
    search,
    role: "ALL",
    isActive: "ALL",
  });

  return (
    <div className="space-y-8">
      <PageHeader title="Team" description="Browse your workspace members, their access level, and current account status." />
      <div className="space-y-5">
        <div className="surface-card-muted p-4">
          <SearchInput placeholder="Search team members..." value={search} onChange={setSearch} className="max-w-md" />
        </div>

        {usersQuery.isLoading ? (
          <div className="flex min-h-[240px] items-center justify-center">
            <LoadingSpinner />
          </div>
        ) : null}

        {usersQuery.isError ? (
          <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
            We could not load the team list right now. Please try again.
          </div>
        ) : null}

        {usersQuery.data && usersQuery.data.length > 0 ? <TeamMembersList users={usersQuery.data} /> : null}
        {usersQuery.data && usersQuery.data.length === 0 ? (
          <EmptyState title="No team members found" description="Try a different search or add more users later as the workspace grows." />
        ) : null}
      </div>
    </div>
  );
}

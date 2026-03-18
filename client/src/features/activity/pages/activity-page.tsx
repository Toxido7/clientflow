import { useState } from "react";
import { EmptyState } from "@/components/shared/empty-state";
import { LoadingSpinner } from "@/components/shared/loading-spinner";
import { PageHeader } from "@/components/shared/page-header";
import { ActivityList } from "@/features/activity/components/activity-list";
import { useActivity } from "@/features/activity/hooks/use-activity";

export function ActivityPage() {
  const [action, setAction] = useState("");
  const [entityType, setEntityType] = useState("");
  const activityQuery = useActivity({
    action: action || undefined,
    entityType: entityType || undefined,
  });

  return (
    <div className="space-y-8">
      <PageHeader title="Activity" description="Review the latest workspace actions across clients, tasks, and user operations." />
      <div className="surface-card-muted space-y-4 p-5">
        <div className="space-y-1">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-400">Filters</p>
          <p className="text-sm leading-6 text-slate-500">Narrow the timeline by action type or entity to inspect workspace changes more easily.</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <select
            className="h-11 rounded-2xl border border-slate-200 bg-white px-4 text-sm text-slate-700 outline-none shadow-[0_8px_24px_rgba(15,23,42,0.04)] focus-visible:border-blue-200 focus-visible:ring-4 focus-visible:ring-blue-100"
            value={action}
            onChange={(event) => setAction(event.target.value)}
          >
            <option value="">All Actions</option>
            <option value="CLIENT_CREATED">Client Created</option>
            <option value="CLIENT_UPDATED">Client Updated</option>
            <option value="CLIENT_DELETED">Client Deleted</option>
            <option value="CLIENT_STATUS_CHANGED">Client Status Changed</option>
            <option value="TASK_CREATED">Task Created</option>
            <option value="TASK_UPDATED">Task Updated</option>
            <option value="TASK_DELETED">Task Deleted</option>
            <option value="TASK_STATUS_CHANGED">Task Status Changed</option>
            <option value="TASK_ASSIGNED">Task Assigned</option>
            <option value="TASK_REASSIGNED">Task Reassigned</option>
          </select>
          <select
            className="h-11 rounded-2xl border border-slate-200 bg-white px-4 text-sm text-slate-700 outline-none shadow-[0_8px_24px_rgba(15,23,42,0.04)] focus-visible:border-blue-200 focus-visible:ring-4 focus-visible:ring-blue-100"
            value={entityType}
            onChange={(event) => setEntityType(event.target.value)}
          >
            <option value="">All Entities</option>
            <option value="CLIENT">Client</option>
            <option value="TASK">Task</option>
          </select>
        </div>
      </div>

      {activityQuery.isLoading ? (
        <div className="flex min-h-[240px] items-center justify-center">
          <LoadingSpinner />
        </div>
      ) : null}

      {activityQuery.isError ? (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          We could not load the activity feed right now. Please try again.
        </div>
      ) : null}

      {activityQuery.data && activityQuery.data.length > 0 ? (
        <div className="rounded-[30px] border border-slate-200/70 bg-white/55 p-2 md:p-3">
          <ActivityList items={activityQuery.data} />
        </div>
      ) : null}
      {activityQuery.data && activityQuery.data.length === 0 ? (
        <EmptyState title="No activity found" description="Try a different filter or complete some client and task actions to populate the timeline." />
      ) : null}
    </div>
  );
}

import { useMemo } from "react";
import { EmptyState } from "@/components/shared/empty-state";
import { LoadingSpinner } from "@/components/shared/loading-spinner";
import { PageHeader } from "@/components/shared/page-header";
import { DashboardStatsGrid } from "@/features/dashboard/components/dashboard-stats-grid";
import { MonthlyNewClientsChart } from "@/features/dashboard/components/monthly-new-clients-chart";
import { RecentActivityCard } from "@/features/dashboard/components/recent-activity-card";
import { TasksByStatusChart } from "@/features/dashboard/components/tasks-by-status-chart";
import { UpcomingTasksCard } from "@/features/dashboard/components/upcoming-tasks-card";
import { useAuth } from "@/features/auth/hooks/use-auth";
import { useDashboardActivity, useDashboardStats } from "@/features/dashboard/hooks/use-dashboard";
import { useTasks } from "@/features/tasks/hooks/use-tasks";

export function DashboardPage() {
  const { user } = useAuth();
  const statsQuery = useDashboardStats();
  const activityQuery = useDashboardActivity(8);
  const tasksQuery = useTasks({
    search: "",
    status: "ALL",
    priority: "ALL",
    clientId: "ALL",
  });

  const upcomingTasks = useMemo(() => {
    if (!tasksQuery.data) return [];

    return [...tasksQuery.data]
      .filter((task) => task.status !== "DONE")
      .sort((left, right) => {
        if (!left.dueDate && !right.dueDate) return 0;
        if (!left.dueDate) return 1;
        if (!right.dueDate) return -1;
        return new Date(left.dueDate).getTime() - new Date(right.dueDate).getTime();
      })
      .slice(0, 5);
  }, [tasksQuery.data]);

  if (statsQuery.isLoading) {
    return (
      <div className="flex min-h-[320px] items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  if (statsQuery.isError || !statsQuery.data) {
    return <EmptyState title="Dashboard unavailable" description="We could not load the dashboard summary right now. Please try again." />;
  }

  const stats = statsQuery.data;

  return (
    <div className="space-y-7">
      <PageHeader title="Dashboard" description="A live workspace summary for client momentum, task delivery, and recent activity." />
      <section className="surface-panel overflow-hidden p-7 md:p-8">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div className="space-y-4">
            <div className="inline-flex rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-blue-700">
              Workspace Overview
            </div>
            <div className="space-y-3">
              <h2 className="max-w-3xl text-3xl font-semibold tracking-[-0.06em] text-slate-950 md:text-[2.75rem]">
                Welcome back, {user?.name ?? "workspace member"}.
              </h2>
              <p className="max-w-2xl text-[15px] leading-7 text-slate-500 md:text-base">
                Here is the current pulse of ClientFlow, with client growth, task delivery, recent activity, and the nearest work items that still need attention.
              </p>
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-[24px] bg-slate-950 px-4 py-5 text-white shadow-[0_18px_40px_rgba(15,23,42,0.2)]">
              <p className="text-[11px] uppercase tracking-[0.22em] text-slate-300">Clients</p>
              <p className="mt-3 text-3xl font-semibold tracking-[-0.05em]">{stats.totalClients}</p>
            </div>
            <div className="rounded-[24px] border border-slate-200 bg-white px-4 py-5">
              <p className="text-[11px] uppercase tracking-[0.22em] text-slate-400">Pending</p>
              <p className="mt-3 text-3xl font-semibold tracking-[-0.05em] text-slate-950">{stats.pendingTasks}</p>
            </div>
            <div className="rounded-[24px] border border-blue-100 bg-blue-50 px-4 py-5">
              <p className="text-[11px] uppercase tracking-[0.22em] text-blue-500">Completed</p>
              <p className="mt-3 text-3xl font-semibold tracking-[-0.05em] text-slate-950">{stats.completedTasks}</p>
            </div>
          </div>
        </div>
      </section>
      <DashboardStatsGrid stats={stats} />
      <section className="grid gap-5 xl:grid-cols-2">
        <TasksByStatusChart data={stats.tasksByStatus} />
        <MonthlyNewClientsChart data={stats.monthlyNewClients} />
      </section>
      <section className="grid gap-5 xl:grid-cols-[1.15fr_0.85fr]">
        <RecentActivityCard items={activityQuery.data ?? []} isLoading={activityQuery.isLoading} />
        <UpcomingTasksCard tasks={upcomingTasks} isLoading={tasksQuery.isLoading} />
      </section>
    </div>
  );
}

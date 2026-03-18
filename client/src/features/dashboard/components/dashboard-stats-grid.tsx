import { StatCard } from "@/components/shared/stat-card";
import type { DashboardStatSummary } from "@/types/dashboard";

export function DashboardStatsGrid({ stats }: { stats: DashboardStatSummary }) {
  const cards = [
    { title: "Total Clients", value: String(stats.totalClients), description: "All client records currently in the workspace.", accent: true },
    { title: "Active Clients", value: String(stats.activeClients), description: "Clients marked as active and currently engaged." },
    { title: "Pending Tasks", value: String(stats.pendingTasks), description: "Tasks currently awaiting completion or still in progress." },
    { title: "Completed Tasks", value: String(stats.completedTasks), description: "Tasks finished across the current workspace." },
    { title: "Overdue Tasks", value: String(stats.overdueTasks), description: "Tasks whose due date has already passed." },
    { title: "Total Tasks", value: String(stats.totalTasks), description: "All tasks currently tracked in the system." },
  ];

  return (
    <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {cards.map((card) => (
        <StatCard key={card.title} {...card} />
      ))}
    </section>
  );
}

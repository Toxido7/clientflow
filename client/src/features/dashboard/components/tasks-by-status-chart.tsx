import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { ChartCard } from "@/features/dashboard/components/chart-card";
import type { DashboardStatSummary } from "@/types/dashboard";

const colors = {
  TODO: "#94a3b8",
  IN_PROGRESS: "#3b82f6",
  DONE: "#10b981",
  OVERDUE: "#ef4444",
} as const;

export function TasksByStatusChart({ data }: { data: DashboardStatSummary["tasksByStatus"] }) {
  return (
    <ChartCard title="Tasks By Status" description="A quick view of current workflow distribution across the workspace.">
      {data.every((item) => item.count === 0) ? (
        <div className="flex h-[280px] items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-slate-50 text-sm text-slate-500">
          No task data yet.
        </div>
      ) : (
        <div className="h-[280px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={data} dataKey="count" nameKey="status" innerRadius={65} outerRadius={95} paddingAngle={4}>
                {data.map((entry) => (
                  <Cell key={entry.status} fill={colors[entry.status]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      )}
    </ChartCard>
  );
}

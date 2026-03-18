import { Card, CardContent } from "@/components/ui/card";
import type { ActivityRecord } from "@/types/activity";

interface ActivityListProps {
  items: ActivityRecord[];
  compact?: boolean;
}

function formatTimestamp(value: string) {
  return new Date(value).toLocaleString();
}

export function ActivityList({ items, compact = false }: ActivityListProps) {
  return (
    <div className={compact ? "space-y-3.5" : "space-y-4"}>
      {items.map((item) => (
        <Card key={item.id} className={compact ? "" : "overflow-hidden"}>
          <CardContent
            className={
              compact
                ? "flex flex-col gap-4 p-5 sm:flex-row sm:items-start sm:justify-between"
                : "grid gap-5 p-6 md:grid-cols-[1fr_auto] md:items-start md:p-7"
            }
          >
            <div className="min-w-0 space-y-3.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-600">
                  {item.action.replace(/_/g, " ")}
                </span>
                <span className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-blue-700">
                  {item.entityType}
                </span>
              </div>
              <p className="text-sm leading-7 text-slate-700">{item.message}</p>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs uppercase tracking-[0.14em] text-slate-400">
                <span className="font-semibold text-slate-500">{item.user.name}</span>
                <span>/</span>
                <span className="normal-case tracking-normal">{item.user.email}</span>
              </div>
            </div>
            <div className="shrink-0 pt-0.5 text-xs uppercase tracking-[0.14em] text-slate-400">{formatTimestamp(item.createdAt)}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

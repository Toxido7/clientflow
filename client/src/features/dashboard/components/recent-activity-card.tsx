import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ActivityList } from "@/features/activity/components/activity-list";
import type { ActivityRecord } from "@/types/activity";

export function RecentActivityCard({ items, isLoading = false }: { items: ActivityRecord[]; isLoading?: boolean }) {
  return (
    <Card className="overflow-hidden">
      <CardHeader className="border-b border-slate-100/90 bg-slate-50/70 pb-6 pt-8">
        <CardTitle>Recent Activity</CardTitle>
        <CardDescription>The latest actions across clients, tasks, and team workflows.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 px-6 pb-6 pt-7 md:px-7 md:pb-7 md:pt-8">
        {isLoading ? (
          <div className="surface-card-muted px-5 py-9 text-sm text-slate-500">Loading recent activity...</div>
        ) : items.length > 0 ? (
          <ActivityList items={items} compact />
        ) : (
          <div className="surface-card-muted px-5 py-9 text-sm text-slate-500">No recent activity yet.</div>
        )}
      </CardContent>
    </Card>
  );
}

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { TaskRecord } from "@/types/task";

export function TaskMetadataCard({ task }: { task: TaskRecord }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Metadata</CardTitle>
      </CardHeader>
      <CardContent className="space-y-5 pt-1 text-sm text-slate-600">
        <div className="space-y-1.5">
          <p className="text-xs uppercase tracking-[0.15em] text-slate-400">Created By</p>
          <p>{task.createdBy.name}</p>
          <p>{task.createdBy.email}</p>
        </div>
        <div className="space-y-1.5">
          <p className="text-xs uppercase tracking-[0.15em] text-slate-400">Created At</p>
          <p>{new Date(task.createdAt).toLocaleString()}</p>
        </div>
        <div className="space-y-1.5">
          <p className="text-xs uppercase tracking-[0.15em] text-slate-400">Updated At</p>
          <p>{new Date(task.updatedAt).toLocaleString()}</p>
        </div>
        <div className="space-y-1.5">
          <p className="text-xs uppercase tracking-[0.15em] text-slate-400">Related Client</p>
          <p>{task.client.fullName}</p>
          <p>{task.client.company ?? "No company listed"}</p>
        </div>
      </CardContent>
    </Card>
  );
}

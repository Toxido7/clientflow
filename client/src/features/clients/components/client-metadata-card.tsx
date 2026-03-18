import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { ClientRecord } from "@/types/client";

export function ClientMetadataCard({ client }: { client: ClientRecord }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Metadata</CardTitle>
      </CardHeader>
      <CardContent className="space-y-5 pt-1 text-sm text-slate-600">
        <div className="space-y-1.5">
          <p className="text-xs uppercase tracking-[0.15em] text-slate-400">Created By</p>
          <p>{client.createdBy.name}</p>
          <p>{client.createdBy.email}</p>
        </div>
        <div className="space-y-1.5">
          <p className="text-xs uppercase tracking-[0.15em] text-slate-400">Created At</p>
          <p>{new Date(client.createdAt).toLocaleString()}</p>
        </div>
        <div className="space-y-1.5">
          <p className="text-xs uppercase tracking-[0.15em] text-slate-400">Updated At</p>
          <p>{new Date(client.updatedAt).toLocaleString()}</p>
        </div>
        <div className="space-y-1.5">
          <p className="text-xs uppercase tracking-[0.15em] text-slate-400">Linked Tasks</p>
          <p>{client._count.tasks} tasks currently linked</p>
        </div>
      </CardContent>
    </Card>
  );
}

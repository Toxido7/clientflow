import { StatusBadge } from "@/components/shared/status-badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { ClientRecord } from "@/types/client";

export function ClientDetailsOverview({ client }: { client: ClientRecord }) {
  return (
    <Card>
      <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-2">
          <CardTitle>{client.fullName}</CardTitle>
          <CardDescription>{client.company ?? "Independent / no company listed"}</CardDescription>
        </div>
        <StatusBadge status={client.status} />
      </CardHeader>
      <CardContent className="grid gap-5 pt-1 md:grid-cols-2">
        <div className="space-y-1.5">
          <p className="text-xs uppercase tracking-[0.15em] text-slate-400">Email</p>
          <p className="text-sm text-slate-700">{client.email ?? "No email provided"}</p>
        </div>
        <div className="space-y-1.5">
          <p className="text-xs uppercase tracking-[0.15em] text-slate-400">Phone</p>
          <p className="text-sm text-slate-700">{client.phone ?? "No phone provided"}</p>
        </div>
        <div className="space-y-1.5">
          <p className="text-xs uppercase tracking-[0.15em] text-slate-400">Country</p>
          <p className="text-sm text-slate-700">{client.country ?? "No country provided"}</p>
        </div>
        <div className="space-y-1.5">
          <p className="text-xs uppercase tracking-[0.15em] text-slate-400">Assigned Staff</p>
          <p className="text-sm text-slate-700">{client.assignedUser?.name ?? "Unassigned"}</p>
        </div>
      </CardContent>
    </Card>
  );
}

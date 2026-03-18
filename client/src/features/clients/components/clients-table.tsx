import { Pencil, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { ClientRecord } from "@/types/client";

interface ClientsTableProps {
  clients: ClientRecord[];
  onEdit: (client: ClientRecord) => void;
  onDelete: (client: ClientRecord) => void;
}

export function ClientsTable({ clients, onEdit, onDelete }: ClientsTableProps) {
  return (
    <>
      <Card className="hidden overflow-hidden md:block">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200/80">
            <thead className="bg-slate-50/85">
              <tr className="text-left text-xs uppercase tracking-[0.16em] text-slate-400">
                <th className="px-6 py-4 font-medium">Client</th>
                <th className="px-6 py-4 font-medium">Contact</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium">Assigned</th>
                <th className="px-6 py-4 font-medium">Created</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100/90 bg-white">
              {clients.map((client) => (
                <tr key={client.id} className="align-top transition-all duration-200 hover:bg-slate-50/80">
                  <td className="px-6 py-5">
                    <div className="space-y-1">
                      <Link className="font-semibold tracking-[-0.02em] text-slate-950 hover:text-blue-700" to={`/clients/${client.id}`}>
                        {client.fullName}
                      </Link>
                      <p className="text-sm text-slate-500">{client.company ?? "No company added"}</p>
                    </div>
                  </td>
                  <td className="px-6 py-5 text-sm text-slate-500">
                    <div>{client.email ?? "No email"}</div>
                    <div>{client.phone ?? "No phone"}</div>
                  </td>
                  <td className="px-6 py-5">
                    <StatusBadge status={client.status} />
                  </td>
                  <td className="px-6 py-5 text-sm text-slate-500">{client.assignedUser?.name ?? "Unassigned"}</td>
                  <td className="px-6 py-5 text-sm text-slate-500">{new Date(client.createdAt).toLocaleDateString()}</td>
                  <td className="px-6 py-5">
                    <div className="flex justify-end gap-2">
                      <Button asChild variant="outline" size="sm">
                        <Link to={`/clients/${client.id}`}>View</Link>
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => onEdit(client)}>
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => onDelete(client)}>
                        <Trash2 className="h-4 w-4 text-rose-600" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <div className="grid gap-4 md:hidden">
        {clients.map((client) => (
          <Card key={client.id}>
            <CardContent className="space-y-4 p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <Link className="text-base font-semibold tracking-[-0.03em] text-slate-950 hover:text-blue-700" to={`/clients/${client.id}`}>
                    {client.fullName}
                  </Link>
                  <p className="text-sm text-slate-500">{client.company ?? "No company added"}</p>
                </div>
                <StatusBadge status={client.status} />
              </div>
              <div className="space-y-1 text-sm text-slate-500">
                <p>{client.email ?? "No email"}</p>
                <p>{client.phone ?? "No phone"}</p>
                <p>{client.assignedUser?.name ?? "Unassigned"}</p>
              </div>
              <div className="flex gap-2">
                <Button asChild variant="outline" size="sm">
                  <Link to={`/clients/${client.id}`}>View</Link>
                </Button>
                <Button variant="ghost" size="sm" onClick={() => onEdit(client)}>
                  Edit
                </Button>
                <Button variant="ghost" size="sm" className="text-rose-600" onClick={() => onDelete(client)}>
                  Delete
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </>
  );
}

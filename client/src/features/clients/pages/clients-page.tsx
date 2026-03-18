import { startTransition, useDeferredValue, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/shared/empty-state";
import { LoadingSpinner } from "@/components/shared/loading-spinner";
import { PageHeader } from "@/components/shared/page-header";
import { ClientDeleteDialog } from "@/features/clients/components/client-delete-dialog";
import { ClientFormDialog } from "@/features/clients/components/client-form-dialog";
import { ClientListToolbar } from "@/features/clients/components/client-list-toolbar";
import { ClientsTable } from "@/features/clients/components/clients-table";
import { useClients } from "@/features/clients/hooks/use-clients";
import type { ClientRecord, ClientStatus } from "@/types/client";

export function ClientsPage() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<ClientStatus | "ALL">("ALL");
  const [isCreateOpen, setCreateOpen] = useState(false);
  const [editingClient, setEditingClient] = useState<ClientRecord | null>(null);
  const [deletingClient, setDeletingClient] = useState<ClientRecord | null>(null);
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);
  const deferredSearch = useDeferredValue(search);
  const filters = useMemo(() => ({ search: deferredSearch, status }), [deferredSearch, status]);
  const clientsQuery = useClients(filters);

  return (
    <div className="space-y-8">
      <PageHeader
        title="Clients"
        description="Manage client relationships, contact details, and account ownership in one place."
        action={<Button onClick={() => setCreateOpen(true)}>Add Client</Button>}
      />
      {feedbackMessage ? <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">{feedbackMessage}</div> : null}
      <div className="space-y-5">
        <ClientListToolbar
          search={search}
          status={status}
          onSearchChange={(value) => startTransition(() => setSearch(value))}
          onStatusChange={setStatus}
        />

        {clientsQuery.isLoading ? (
          <div className="flex min-h-[240px] items-center justify-center">
            <LoadingSpinner />
          </div>
        ) : null}

        {clientsQuery.isError ? (
          <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
            We could not load the clients list right now. Please try again.
          </div>
        ) : null}

        {clientsQuery.data && clientsQuery.data.length > 0 ? (
          <ClientsTable clients={clientsQuery.data} onEdit={setEditingClient} onDelete={setDeletingClient} />
        ) : null}

        {clientsQuery.data && clientsQuery.data.length === 0 ? (
          <EmptyState title="No clients found" description="Try a different search or add your first client to start building the workspace." />
        ) : null}
      </div>

      <ClientFormDialog open={isCreateOpen} onOpenChange={setCreateOpen} onSuccess={setFeedbackMessage} />
      <ClientFormDialog
        open={Boolean(editingClient)}
        onOpenChange={(open) => {
          if (!open) setEditingClient(null);
        }}
        client={editingClient ?? undefined}
        onSuccess={(message) => {
          setFeedbackMessage(message);
          setEditingClient(null);
        }}
      />
      <ClientDeleteDialog
        client={deletingClient}
        open={Boolean(deletingClient)}
        onOpenChange={(open) => {
          if (!open) setDeletingClient(null);
        }}
        onSuccess={(message) => {
          setFeedbackMessage(message);
          setDeletingClient(null);
        }}
      />
    </div>
  );
}

import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/shared/empty-state";
import { LoadingSpinner } from "@/components/shared/loading-spinner";
import { PageHeader } from "@/components/shared/page-header";
import { ClientDeleteDialog } from "@/features/clients/components/client-delete-dialog";
import { ClientDetailsOverview } from "@/features/clients/components/client-details-overview";
import { ClientFormDialog } from "@/features/clients/components/client-form-dialog";
import { ClientMetadataCard } from "@/features/clients/components/client-metadata-card";
import { ClientNotesCard } from "@/features/clients/components/client-notes-card";
import { useClient } from "@/features/clients/hooks/use-clients";
import { ClientRelatedTasksSummary } from "@/features/tasks/components/client-related-tasks-summary";

export function ClientDetailsPage() {
  const navigate = useNavigate();
  const { clientId } = useParams();
  const [isEditOpen, setEditOpen] = useState(false);
  const [isDeleteOpen, setDeleteOpen] = useState(false);
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);
  const clientQuery = useClient(clientId);

  if (clientQuery.isLoading) {
    return (
      <div className="flex min-h-[320px] items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  if (clientQuery.isError || !clientQuery.data) {
    return <EmptyState title="Client not found" description="The client record could not be loaded or may have been removed." />;
  }

  const client = clientQuery.data;

  return (
    <div className="space-y-8">
      <PageHeader
        title="Client Details"
        description="Review account status, relationship notes, ownership, and key contact information."
        action={
          <div className="flex gap-3">
            <Button variant="outline" onClick={() => setEditOpen(true)}>
              Edit Client
            </Button>
            <Button className="bg-rose-600 hover:bg-rose-700" onClick={() => setDeleteOpen(true)}>
              Delete
            </Button>
          </div>
        }
      />
      {feedbackMessage ? <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">{feedbackMessage}</div> : null}
      <div className="grid gap-7 xl:grid-cols-[1.4fr_0.8fr]">
        <div className="space-y-7">
          <ClientDetailsOverview client={client} />
          <ClientNotesCard notes={client.notes} />
          <ClientRelatedTasksSummary clientId={client.id} />
        </div>
        <div className="space-y-7">
          <ClientMetadataCard client={client} />
        </div>
      </div>
      <ClientFormDialog open={isEditOpen} onOpenChange={setEditOpen} client={client} onSuccess={setFeedbackMessage} />
      <ClientDeleteDialog
        client={client}
        open={isDeleteOpen}
        onOpenChange={setDeleteOpen}
        onSuccess={() => {
          navigate("/clients", { replace: true });
        }}
      />
    </div>
  );
}

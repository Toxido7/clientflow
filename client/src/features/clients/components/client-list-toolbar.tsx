import { SearchInput } from "@/components/shared/search-input";
import { ClientStatusFilter } from "@/features/clients/components/client-status-filter";
import type { ClientStatus } from "@/types/client";

interface ClientListToolbarProps {
  search: string;
  status: ClientStatus | "ALL";
  onSearchChange: (value: string) => void;
  onStatusChange: (value: ClientStatus | "ALL") => void;
}

export function ClientListToolbar({ search, status, onSearchChange, onStatusChange }: ClientListToolbarProps) {
  return (
    <div className="surface-card-muted flex flex-col gap-3 p-4 md:flex-row md:items-center md:justify-between">
      <SearchInput placeholder="Search clients..." value={search} onChange={onSearchChange} className="max-w-md" />
      <ClientStatusFilter value={status} onChange={onStatusChange} />
    </div>
  );
}

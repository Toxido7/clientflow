import { Badge } from "@/components/ui/badge";

const statusVariantMap: Record<string, "secondary" | "success" | "warning" | "danger" | "info"> = {
  LEAD: "info",
  ACTIVE: "success",
  INACTIVE: "secondary",
  VIP: "warning",
  TODO: "secondary",
  IN_PROGRESS: "info",
  DONE: "success",
  OVERDUE: "danger",
};

export function StatusBadge({ status }: { status: string }) {
  return <Badge variant={statusVariantMap[status] ?? "secondary"}>{status.replace(/_/g, " ")}</Badge>;
}

import { Badge } from "@/components/ui/badge";

const priorityVariantMap: Record<string, "secondary" | "success" | "warning" | "danger"> = {
  LOW: "secondary",
  MEDIUM: "success",
  HIGH: "warning",
  URGENT: "danger",
};

export function PriorityBadge({ priority }: { priority: string }) {
  return <Badge variant={priorityVariantMap[priority] ?? "secondary"}>{priority}</Badge>;
}

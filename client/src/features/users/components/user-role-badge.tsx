import { Badge } from "@/components/ui/badge";
import type { UserRole } from "@/types/user";

export function UserRoleBadge({ role }: { role: UserRole }) {
  return <Badge variant={role === "ADMIN" ? "info" : "secondary"}>{role}</Badge>;
}

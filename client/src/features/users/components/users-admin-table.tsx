import { Shield, UserCog } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { UserRoleBadge } from "@/features/users/components/user-role-badge";
import { UserStatusBadge } from "@/features/users/components/user-status-badge";
import type { UserRecord } from "@/types/user";

interface UsersAdminTableProps {
  users: UserRecord[];
  onChangeRole: (user: UserRecord) => void;
  onToggleStatus: (user: UserRecord) => void;
}

export function UsersAdminTable({ users, onChangeRole, onToggleStatus }: UsersAdminTableProps) {
  return (
    <>
      <Card className="hidden overflow-hidden lg:block">
        <div className="overflow-x-auto px-2 py-2 md:px-3 md:py-3">
          <table className="min-w-[1080px] divide-y divide-slate-200/80">
            <thead className="bg-slate-50/85">
              <tr className="text-left text-xs uppercase tracking-[0.16em] text-slate-400">
                <th className="px-6 py-4 font-medium">User</th>
                <th className="px-4 py-4 font-medium">Role</th>
                <th className="px-4 py-4 font-medium">Status</th>
                <th className="px-4 py-4 font-medium">Assigned Work</th>
                <th className="px-4 py-4 font-medium">Joined</th>
                <th className="px-6 py-4 font-medium text-right">Admin Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100/90 bg-white">
              {users.map((user) => (
                <tr key={user.id} className="align-middle transition-colors duration-200 hover:bg-slate-50/70">
                  <td className="px-6 py-5">
                    <div className="space-y-1">
                      <p className="font-semibold tracking-[-0.02em] text-slate-950">{user.name}</p>
                      <p className="text-sm text-slate-500">{user.email}</p>
                    </div>
                  </td>
                  <td className="px-4 py-5">
                    <UserRoleBadge role={user.role} />
                  </td>
                  <td className="px-4 py-5">
                    <UserStatusBadge isActive={user.isActive} />
                  </td>
                  <td className="px-4 py-5 text-sm text-slate-500">{user._count.assignedClients} clients / {user._count.assignedTasks} tasks</td>
                  <td className="px-4 py-5 text-sm text-slate-500">{new Date(user.createdAt).toLocaleDateString()}</td>
                  <td className="px-6 py-5">
                    <div className="flex justify-end gap-2 whitespace-nowrap">
                      <Button variant="ghost" size="sm" className="gap-2 whitespace-nowrap px-3" onClick={() => onChangeRole(user)}>
                        <Shield className="h-4 w-4" />
                        Role
                      </Button>
                      <Button variant="ghost" size="sm" className="gap-2 whitespace-nowrap px-3" onClick={() => onToggleStatus(user)}>
                        <UserCog className="h-4 w-4" />
                        Status
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <div className="grid gap-4 lg:hidden">
        {users.map((user) => (
          <Card key={user.id}>
            <CardContent className="space-y-4 p-5">
              <div className="space-y-1">
                <p className="text-base font-semibold text-slate-900">{user.name}</p>
                <p className="text-sm text-slate-500">{user.email}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <UserRoleBadge role={user.role} />
                <UserStatusBadge isActive={user.isActive} />
              </div>
              <div className="text-sm text-slate-500">{user._count.assignedClients} clients / {user._count.assignedTasks} tasks</div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={() => onChangeRole(user)}>
                  Change Access
                </Button>
                <Button variant="ghost" size="sm" onClick={() => onToggleStatus(user)}>
                  {user.isActive ? "Deactivate" : "Activate"}
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </>
  );
}

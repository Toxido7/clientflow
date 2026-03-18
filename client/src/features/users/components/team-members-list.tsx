import { Card, CardContent } from "@/components/ui/card";
import { UserRoleBadge } from "@/features/users/components/user-role-badge";
import { UserStatusBadge } from "@/features/users/components/user-status-badge";
import type { UserRecord } from "@/types/user";

export function TeamMembersList({ users }: { users: UserRecord[] }) {
  return (
    <>
      <Card className="hidden overflow-hidden xl:block">
        <div className="px-2 py-2 md:px-3 md:py-3">
          <table className="w-full table-fixed divide-y divide-slate-200/80 rounded-[24px] overflow-hidden">
            <thead className="bg-slate-50/85">
              <tr className="text-left text-xs uppercase tracking-[0.16em] text-slate-400">
                <th className="w-[30%] px-6 py-4 font-medium">Member</th>
                <th className="w-[14%] px-4 py-4 font-medium">Role</th>
                <th className="w-[14%] px-4 py-4 font-medium">Status</th>
                <th className="w-[24%] px-4 py-4 font-medium">Assigned Work</th>
                <th className="w-[18%] px-6 py-4 font-medium">Joined</th>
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
                  <td className="px-6 py-5 text-sm text-slate-500">{new Date(user.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <div className="grid gap-4 xl:hidden">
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
            </CardContent>
          </Card>
        ))}
      </div>
    </>
  );
}

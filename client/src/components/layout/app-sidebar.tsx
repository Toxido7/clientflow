import { PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { NavLink } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { BrandMark } from "@/components/shared/brand-mark";
import { useAuth } from "@/features/auth/hooks/use-auth";
import { cn } from "@/lib/utils";
import { sidebarLinks } from "@/lib/constants";

interface AppSidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

export function AppSidebar({ collapsed, onToggle }: AppSidebarProps) {
  const { user } = useAuth();
  const visibleLinks = sidebarLinks.filter((link) => link.to !== "/users" || user?.role === "ADMIN");

  return (
    <aside
      className={cn(
        "hidden h-screen border-r border-slate-200/80 bg-white/92 px-3 py-4 backdrop-blur-xl transition-[width] duration-300 ease-out lg:flex lg:flex-col",
        collapsed ? "lg:w-24" : "lg:w-72",
      )}
    >
      <div className="mb-6 flex items-center justify-between gap-3 px-2">
        <div className={cn("overflow-hidden transition-all duration-300", collapsed ? "w-0 opacity-0" : "opacity-100")}>
          <BrandMark />
        </div>
        <Button size="icon" variant="ghost" className="shrink-0" onClick={onToggle} aria-label="Toggle sidebar">
          {collapsed ? <PanelLeftOpen className="h-5 w-5" /> : <PanelLeftClose className="h-5 w-5" />}
        </Button>
      </div>

      <div className="mb-4 px-2">
        <div className={cn("rounded-[24px] border border-slate-200/80 bg-slate-50/80 p-2", collapsed && "p-1.5")}>
          <p className={cn("px-2 pb-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-400", collapsed && "hidden")}>
            Workspace
          </p>
          <nav className="max-h-[calc(100vh-12rem)] space-y-1 overflow-y-auto pr-1">
            {visibleLinks.map(({ icon: Icon, label, to }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  cn(
                    "group flex items-center gap-3 rounded-2xl px-3 py-3 text-sm font-medium text-slate-500 transition-all duration-200 hover:bg-white hover:text-slate-950",
                    isActive &&
                      "bg-[linear-gradient(135deg,#0f172a_0%,#172554_100%)] text-white shadow-[0_14px_28px_rgba(15,23,42,0.18)] hover:text-white",
                    collapsed && "justify-center px-2.5",
                  )
                }
              >
                <Icon className="h-5 w-5 shrink-0" />
                {!collapsed && <span className="truncate tracking-[-0.01em]">{label}</span>}
              </NavLink>
            ))}
          </nav>
        </div>
      </div>

      <div className={cn("mt-auto rounded-[24px] border border-slate-200/80 bg-slate-50/80 px-4 py-4", collapsed && "px-2.5")}>
        {!collapsed ? (
          <>
            <p className="text-sm font-semibold tracking-[-0.02em] text-slate-900">{user?.name ?? "Workspace User"}</p>
            <p className="mt-1 text-[11px] uppercase tracking-[0.2em] text-slate-400">{user?.role ?? "Member"}</p>
          </>
        ) : (
          <div className="flex h-11 items-center justify-center rounded-2xl bg-white text-xs font-semibold text-slate-500">
            {user?.name?.slice(0, 1) ?? "U"}
          </div>
        )}
      </div>
    </aside>
  );
}

import { X } from "lucide-react";
import { NavLink } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { BrandMark } from "@/components/shared/brand-mark";
import { useAuth } from "@/features/auth/hooks/use-auth";
import { cn } from "@/lib/utils";
import { sidebarLinks } from "@/lib/constants";

interface MobileSidebarSheetProps {
  open: boolean;
  onClose: () => void;
}

export function MobileSidebarSheet({ open, onClose }: MobileSidebarSheetProps) {
  const { user } = useAuth();
  const visibleLinks = sidebarLinks.filter((link) => link.to !== "/users" || user?.role === "ADMIN");

  return (
    <div
      className={cn(
        "fixed inset-0 z-30 bg-slate-950/32 backdrop-blur-sm transition-all duration-300 lg:hidden",
        open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0",
      )}
    >
      <div
        className={cn(
          "h-full w-72 border-r border-slate-200 bg-white/96 p-4 shadow-[0_20px_60px_rgba(15,23,42,0.18)] transition-transform duration-300 ease-out",
          open ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="mb-6 flex items-center justify-between">
          <BrandMark />
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="h-5 w-5" />
          </Button>
        </div>
        <nav className="space-y-1 rounded-[24px] border border-slate-200/80 bg-slate-50/80 p-2">
          {visibleLinks.map(({ icon: Icon, label, to }) => (
            <NavLink
              key={to}
              to={to}
              onClick={onClose}
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 rounded-2xl px-3 py-3 text-sm font-medium transition-all duration-200",
                  isActive
                    ? "bg-[linear-gradient(135deg,#0f172a_0%,#172554_100%)] text-white shadow-[0_14px_28px_rgba(15,23,42,0.18)]"
                    : "text-slate-500 hover:bg-white hover:text-slate-950",
                )
              }
            >
              <Icon className="h-5 w-5" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
      </div>
    </div>
  );
}

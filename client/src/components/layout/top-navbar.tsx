import { LogOut, Menu, Search, ShieldCheck } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { BrandMark } from "@/components/shared/brand-mark";
import { useAuth } from "@/features/auth/hooks/use-auth";

interface TopNavbarProps {
  onMenuClick: () => void;
}

export function TopNavbar({ onMenuClick }: TopNavbarProps) {
  const navigate = useNavigate();
  const { logout, user } = useAuth();

  async function handleLogout() {
    await logout();
    navigate("/login", { replace: true });
  }

  return (
    <header className="sticky top-0 z-20 flex h-20 items-center justify-between border-b border-slate-200/80 bg-[rgba(244,247,251,0.82)] px-4 backdrop-blur-xl md:px-6">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" className="lg:hidden" onClick={onMenuClick}>
          <Menu className="h-5 w-5" />
        </Button>
        <BrandMark compact />
      </div>

      <div className="flex items-center gap-3">
        <div className="relative hidden w-full max-w-sm md:block">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <Input className="h-12 rounded-[20px] border-slate-200/90 bg-white/90 pl-11 shadow-[0_10px_26px_rgba(15,23,42,0.05)]" placeholder="Search clients, tasks, or team..." />
        </div>
        <div className="hidden items-center gap-3 rounded-[22px] border border-slate-200/90 bg-white/92 px-3 py-2 shadow-[0_10px_26px_rgba(15,23,42,0.05)] md:flex">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-100 text-sm font-semibold tracking-[-0.03em] text-slate-700">
            {user?.name?.slice(0, 1) ?? "U"}
          </div>
          <div className="text-left">
            <p className="text-sm font-semibold tracking-[-0.02em] text-slate-950">{user?.name}</p>
            <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-slate-400">
              {user?.role === "ADMIN" && <ShieldCheck className="h-3.5 w-3.5 text-blue-500" />}
              <span>{user?.role}</span>
            </div>
          </div>
        </div>
        <Button variant="outline" className="gap-2 rounded-[20px]" onClick={handleLogout}>
          <LogOut className="h-4 w-4" />
          Logout
        </Button>
      </div>
    </header>
  );
}

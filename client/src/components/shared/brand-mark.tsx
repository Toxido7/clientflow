import { cn } from "@/lib/utils";

interface BrandMarkProps {
  compact?: boolean;
  className?: string;
}

export function BrandMark({ compact = false, className }: BrandMarkProps) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#0f172a,#1e3a8a)] text-sm font-semibold tracking-[-0.04em] text-white shadow-[0_14px_30px_rgba(30,58,138,0.24)]">
        CF
      </div>
      {!compact ? (
        <div className="space-y-0.5">
          <p className="text-[15px] font-semibold tracking-[-0.04em] text-slate-950">ClientFlow</p>
          <p className="text-[11px] uppercase tracking-[0.24em] text-slate-400">Client Operations Platform</p>
        </div>
      ) : null}
    </div>
  );
}

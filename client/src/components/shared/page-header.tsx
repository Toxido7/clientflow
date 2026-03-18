import type { ReactNode } from "react";

interface PageHeaderProps {
  title: string;
  description: string;
  action?: ReactNode;
}

export function PageHeader({ title, description, action }: PageHeaderProps) {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div className="space-y-3">
        <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-400">ClientFlow Workspace</p>
        <div className="space-y-2">
          <h1 className="text-3xl font-semibold tracking-[-0.05em] text-slate-950 md:text-[2.15rem]">{title}</h1>
          <p className="max-w-2xl text-[15px] leading-7 text-slate-500">{description}</p>
        </div>
      </div>
      {action}
    </div>
  );
}

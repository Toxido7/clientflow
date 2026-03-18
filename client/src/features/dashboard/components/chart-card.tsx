import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { PropsWithChildren } from "react";

interface ChartCardProps extends PropsWithChildren {
  title: string;
  description: string;
}

export function ChartCard({ title, description, children }: ChartCardProps) {
  return (
    <Card className="overflow-hidden">
      <CardHeader className="border-b border-slate-100/90 bg-slate-50/70 pb-6 pt-8">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-400">Insights</p>
            <CardTitle>{title}</CardTitle>
          </div>
          <div className="rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
            Live
          </div>
        </div>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="px-6 pb-6 pt-8 md:px-7 md:pb-7 md:pt-8">{children}</CardContent>
    </Card>
  );
}

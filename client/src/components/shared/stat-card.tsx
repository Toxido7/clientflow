import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

interface StatCardProps {
  title: string;
  value: string;
  description: string;
  accent?: boolean;
}

export function StatCard({ title, value, description, accent = false }: StatCardProps) {
  return (
    <Card
      className={
        accent
          ? "overflow-hidden border-slate-900/10 bg-[linear-gradient(135deg,#0f172a_0%,#172554_100%)] text-white shadow-[0_24px_60px_rgba(15,23,42,0.24)]"
          : ""
      }
    >
      <CardHeader className="pb-4 pt-7 md:pt-8">
        <CardDescription className={accent ? "text-slate-300" : ""}>{title}</CardDescription>
        <CardTitle className={accent ? "text-4xl text-white md:text-[2.5rem]" : "text-3xl md:text-[2.1rem]"}>{value}</CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        <p className={accent ? "text-sm leading-6 text-slate-300" : "text-sm leading-6 text-slate-500"}>{description}</p>
      </CardContent>
    </Card>
  );
}

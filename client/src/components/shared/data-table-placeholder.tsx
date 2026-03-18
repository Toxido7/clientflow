import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function DataTablePlaceholder({ title }: { title: string }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="h-10 rounded-xl bg-slate-100" />
        <div className="h-10 rounded-xl bg-slate-100" />
        <div className="h-10 rounded-xl bg-slate-100" />
        <p className="text-sm text-slate-500">Table structure is ready for future server-backed data.</p>
      </CardContent>
    </Card>
  );
}

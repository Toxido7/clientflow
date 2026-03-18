import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function DashboardChartPlaceholder() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Performance Chart</CardTitle>
        <CardDescription>Reserved for future Recharts composition.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-64 rounded-2xl border border-dashed border-slate-200 bg-slate-50" />
      </CardContent>
    </Card>
  );
}

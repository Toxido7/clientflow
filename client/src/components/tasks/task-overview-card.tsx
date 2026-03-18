import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function TaskOverviewCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Task Overview</CardTitle>
        <CardDescription>Prepared for future list, board, or summary integrations.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-slate-500">Task module UI building blocks can grow from here.</p>
      </CardContent>
    </Card>
  );
}

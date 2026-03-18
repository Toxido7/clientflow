import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function ClientSummaryCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Client Summary</CardTitle>
        <CardDescription>Reusable card scaffold for profile and account snapshots.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-slate-500">Connect real client data in the next phase.</p>
      </CardContent>
    </Card>
  );
}

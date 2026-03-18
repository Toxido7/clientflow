import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function ClientRelatedTasksPlaceholder() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Related Tasks</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-slate-500">Task relationships are ready for the future Tasks module. This section will surface linked work items later.</p>
      </CardContent>
    </Card>
  );
}

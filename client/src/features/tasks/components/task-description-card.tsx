import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function TaskDescriptionCard({ description }: { description: string | null }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Description</CardTitle>
      </CardHeader>
      <CardContent className="pt-1">
        <p className="whitespace-pre-wrap text-sm leading-6 text-slate-600">{description ?? "No task description has been provided yet."}</p>
      </CardContent>
    </Card>
  );
}

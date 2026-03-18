import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function ClientNotesCard({ notes }: { notes: string | null }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Notes</CardTitle>
      </CardHeader>
      <CardContent className="pt-1">
        <p className="whitespace-pre-wrap text-sm leading-6 text-slate-600">{notes ?? "No notes have been added for this client yet."}</p>
      </CardContent>
    </Card>
  );
}

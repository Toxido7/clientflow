import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

export function ConfirmDialogPlaceholder() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Open Confirm</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Confirm action</DialogTitle>
          <DialogDescription>This placeholder is ready for future destructive or irreversible flows.</DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
}

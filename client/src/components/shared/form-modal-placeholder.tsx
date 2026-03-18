import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

export function FormModalPlaceholder() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Add New</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Form modal</DialogTitle>
          <DialogDescription>This modal shell is prepared for React Hook Form and Zod-powered forms.</DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
}

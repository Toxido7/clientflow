import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { clientFormSchema, type ClientFormValues } from "@/features/clients/schemas/client.schema";
import type { ClientRecord } from "@/types/client";

interface ClientFormProps {
  initialValues?: ClientRecord;
  isSubmitting: boolean;
  submitLabel: string;
  onSubmit: (values: ClientFormValues) => void | Promise<void>;
}

const emptyValues: ClientFormValues = {
  fullName: "",
  company: "",
  email: "",
  phone: "",
  country: "",
  status: "LEAD",
  notes: "",
  assignedUserId: "",
};

export function ClientForm({ initialValues, isSubmitting, submitLabel, onSubmit }: ClientFormProps) {
  const form = useForm<ClientFormValues>({
    resolver: zodResolver(clientFormSchema),
    defaultValues: emptyValues,
  });

  useEffect(() => {
    if (!initialValues) {
      form.reset(emptyValues);
      return;
    }

    form.reset({
      fullName: initialValues.fullName,
      company: initialValues.company ?? "",
      email: initialValues.email ?? "",
      phone: initialValues.phone ?? "",
      country: initialValues.country ?? "",
      status: initialValues.status,
      notes: initialValues.notes ?? "",
      assignedUserId: initialValues.assignedUserId ?? "",
    });
  }, [form, initialValues]);

  return (
    <form className="space-y-4" onSubmit={form.handleSubmit(onSubmit)}>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700" htmlFor="fullName">
            Full Name
          </label>
          <Input id="fullName" placeholder="Jane Cooper" {...form.register("fullName")} />
          {form.formState.errors.fullName && <p className="text-sm text-rose-600">{form.formState.errors.fullName.message}</p>}
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700" htmlFor="company">
            Company
          </label>
          <Input id="company" placeholder="Acme Inc." {...form.register("company")} />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700" htmlFor="email">
            Email
          </label>
          <Input id="email" type="email" placeholder="client@company.com" {...form.register("email")} />
          {form.formState.errors.email && <p className="text-sm text-rose-600">{form.formState.errors.email.message}</p>}
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700" htmlFor="phone">
            Phone
          </label>
          <Input id="phone" placeholder="+1 555 000 0000" {...form.register("phone")} />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700" htmlFor="country">
            Country
          </label>
          <Input id="country" placeholder="United States" {...form.register("country")} />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700" htmlFor="status">
            Status
          </label>
          <select
            id="status"
            className="h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none focus-visible:ring-2 focus-visible:ring-slate-300"
            {...form.register("status")}
          >
            <option value="LEAD">Lead</option>
            <option value="ACTIVE">Active</option>
            <option value="INACTIVE">Inactive</option>
            <option value="VIP">VIP</option>
          </select>
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-slate-700" htmlFor="notes">
          Notes
        </label>
        <Textarea id="notes" placeholder="Relationship notes, next steps, and context..." {...form.register("notes")} />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-slate-700" htmlFor="assignedUserId">
          Assigned Staff
        </label>
        <select
          id="assignedUserId"
          disabled
          className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-slate-500 outline-none"
          {...form.register("assignedUserId")}
        >
          <option value="">Unassigned</option>
        </select>
        <p className="text-xs text-slate-400">Staff assignment is ready for the future team directory endpoint.</p>
      </div>

      <div className="flex justify-end">
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Saving..." : submitLabel}
        </Button>
      </div>
    </form>
  );
}

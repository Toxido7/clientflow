import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { taskFormSchema, type TaskFormValues } from "@/features/tasks/schemas/task.schema";
import type { ClientRecord } from "@/types/client";
import type { TaskRecord } from "@/types/task";

interface TaskFormProps {
  clients: ClientRecord[];
  initialValues?: TaskRecord;
  isSubmitting: boolean;
  submitLabel: string;
  onSubmit: (values: TaskFormValues) => void | Promise<void>;
}

const emptyValues: TaskFormValues = {
  title: "",
  description: "",
  status: "TODO",
  priority: "MEDIUM",
  dueDate: "",
  clientId: "",
  assignedToId: "",
};

function toDateInputValue(value: string | null) {
  if (!value) return "";
  return new Date(value).toISOString().slice(0, 10);
}

export function TaskForm({ clients, initialValues, isSubmitting, submitLabel, onSubmit }: TaskFormProps) {
  const form = useForm<TaskFormValues>({
    resolver: zodResolver(taskFormSchema),
    defaultValues: emptyValues,
  });

  useEffect(() => {
    if (!initialValues) {
      form.reset({
        ...emptyValues,
        clientId: clients[0]?.id ?? "",
      });
      return;
    }

    form.reset({
      title: initialValues.title,
      description: initialValues.description ?? "",
      status: initialValues.status,
      priority: initialValues.priority,
      dueDate: toDateInputValue(initialValues.dueDate),
      clientId: initialValues.clientId,
      assignedToId: initialValues.assignedToId ?? "",
    });
  }, [clients, form, initialValues]);

  return (
    <form className="space-y-4" onSubmit={form.handleSubmit(onSubmit)}>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2 md:col-span-2">
          <label className="text-sm font-medium text-slate-700" htmlFor="title">
            Title
          </label>
          <Input id="title" placeholder="Prepare Q2 onboarding plan" {...form.register("title")} />
          {form.formState.errors.title && <p className="text-sm text-rose-600">{form.formState.errors.title.message}</p>}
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
            <option value="TODO">Todo</option>
            <option value="IN_PROGRESS">In Progress</option>
            <option value="DONE">Done</option>
            <option value="OVERDUE">Overdue</option>
          </select>
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700" htmlFor="priority">
            Priority
          </label>
          <select
            id="priority"
            className="h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none focus-visible:ring-2 focus-visible:ring-slate-300"
            {...form.register("priority")}
          >
            <option value="LOW">Low</option>
            <option value="MEDIUM">Medium</option>
            <option value="HIGH">High</option>
            <option value="URGENT">Urgent</option>
          </select>
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700" htmlFor="dueDate">
            Due Date
          </label>
          <Input id="dueDate" type="date" {...form.register("dueDate")} />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700" htmlFor="clientId">
            Related Client
          </label>
          <select
            id="clientId"
            className="h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none focus-visible:ring-2 focus-visible:ring-slate-300"
            {...form.register("clientId")}
          >
            <option value="">Select a client</option>
            {clients.map((client) => (
              <option key={client.id} value={client.id}>
                {client.fullName}
              </option>
            ))}
          </select>
          {form.formState.errors.clientId && <p className="text-sm text-rose-600">{form.formState.errors.clientId.message}</p>}
        </div>
      </div>
      <div className="space-y-2">
        <label className="text-sm font-medium text-slate-700" htmlFor="description">
          Description
        </label>
        <Textarea id="description" placeholder="Capture the scope, owner context, and next steps..." {...form.register("description")} />
      </div>
      <div className="space-y-2">
        <label className="text-sm font-medium text-slate-700" htmlFor="assignedToId">
          Assigned Staff
        </label>
        <select
          id="assignedToId"
          disabled
          className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-slate-500 outline-none"
          {...form.register("assignedToId")}
        >
          <option value="">Unassigned</option>
        </select>
        <p className="text-xs text-slate-400">Staff assignment is architected and ready for a future team directory endpoint.</p>
      </div>
      <div className="flex justify-end">
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Saving..." : submitLabel}
        </Button>
      </div>
    </form>
  );
}

import { z } from "zod";

const optionalText = z
  .string()
  .trim()
  .optional()
  .transform((value) => (value && value.length > 0 ? value : undefined));

export const taskFormSchema = z.object({
  title: z.string().trim().min(2, "Title must be at least 2 characters"),
  description: optionalText,
  status: z.enum(["TODO", "IN_PROGRESS", "DONE", "OVERDUE"]),
  priority: z.enum(["LOW", "MEDIUM", "HIGH", "URGENT"]),
  dueDate: optionalText,
  clientId: z.string().trim().min(1, "Please select a client"),
  assignedToId: optionalText,
});

export type TaskFormValues = z.infer<typeof taskFormSchema>;

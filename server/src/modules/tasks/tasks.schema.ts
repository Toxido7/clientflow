import { z } from "zod";

const taskStatusEnum = z.enum(["TODO", "IN_PROGRESS", "DONE", "OVERDUE"]);
const taskPriorityEnum = z.enum(["LOW", "MEDIUM", "HIGH", "URGENT"]);

const optionalTrimmedString = z
  .string()
  .trim()
  .optional()
  .transform((value) => (value && value.length > 0 ? value : undefined));

const clearableTrimmedString = z
  .union([z.string().trim(), z.undefined()])
  .transform((value) => {
    if (value === undefined) return undefined;
    return value.length > 0 ? value : null;
  });

const optionalDateString = z
  .union([z.string().trim(), z.null(), z.undefined()])
  .transform((value) => (typeof value === "string" && value.length > 0 ? value : undefined))
  .refine((value) => !value || !Number.isNaN(new Date(value).getTime()), "Enter a valid due date");

const clearableDateString = z
  .union([z.string().trim(), z.null(), z.undefined()])
  .transform((value) => {
    if (value === undefined) return undefined;
    if (value === null || value.length === 0) return null;
    return value;
  })
  .refine((value) => !value || !Number.isNaN(new Date(value).getTime()), "Enter a valid due date");

export const listTasksSchema = z.object({
  query: z.object({
    search: z.string().trim().optional(),
    status: taskStatusEnum.optional(),
    priority: taskPriorityEnum.optional(),
    assignedToId: z.string().trim().optional(),
    clientId: z.string().trim().optional(),
  }),
});

export const taskIdParamsSchema = z.object({
  params: z.object({
    id: z.string().trim().min(1),
  }),
});

export const createTaskSchema = z.object({
  body: z.object({
    title: z.string().trim().min(2, "Title must be at least 2 characters"),
    description: optionalTrimmedString,
    status: taskStatusEnum.default("TODO"),
    priority: taskPriorityEnum.default("MEDIUM"),
    dueDate: optionalDateString,
    clientId: z.string().trim().min(1, "Client is required"),
    assignedToId: optionalTrimmedString,
  }),
});

export const updateTaskSchema = z.object({
  params: z.object({
    id: z.string().trim().min(1),
  }),
  body: z
    .object({
      title: z.string().trim().min(2).optional(),
      description: clearableTrimmedString,
      status: taskStatusEnum.optional(),
      priority: taskPriorityEnum.optional(),
      dueDate: clearableDateString,
      clientId: z.string().trim().min(1).optional(),
      assignedToId: clearableTrimmedString,
    })
    .refine((value) => Object.keys(value).length > 0, {
      message: "At least one field must be provided",
    }),
});

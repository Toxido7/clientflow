import { z } from "zod";

const optionalText = z
  .string()
  .trim()
  .optional()
  .transform((value) => (value && value.length > 0 ? value : undefined));

export const clientFormSchema = z.object({
  fullName: z.string().trim().min(2, "Full name must be at least 2 characters"),
  company: optionalText,
  email: z
    .string()
    .trim()
    .optional()
    .refine((value) => !value || z.string().email().safeParse(value).success, "Enter a valid email address")
    .transform((value) => (value && value.length > 0 ? value.toLowerCase() : undefined)),
  phone: optionalText,
  country: optionalText,
  status: z.enum(["LEAD", "ACTIVE", "INACTIVE", "VIP"]),
  notes: optionalText,
  assignedUserId: optionalText,
});

export type ClientFormValues = z.infer<typeof clientFormSchema>;

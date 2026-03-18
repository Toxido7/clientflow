import { z } from "zod";

const clientStatusEnum = z.enum(["LEAD", "ACTIVE", "INACTIVE", "VIP"]);

const nullableOptionalString = z
  .string()
  .trim()
  .optional()
  .transform((value) => (value && value.length > 0 ? value : undefined));

export const listClientsSchema = z.object({
  query: z.object({
    search: z.string().trim().optional(),
    status: clientStatusEnum.optional(),
  }),
});

export const clientIdParamsSchema = z.object({
  params: z.object({
    id: z.string().trim().min(1),
  }),
});

export const createClientSchema = z.object({
  body: z.object({
    fullName: z.string().trim().min(2, "Full name must be at least 2 characters"),
    company: nullableOptionalString,
    email: z
      .string()
      .trim()
      .email("Enter a valid email address")
      .optional()
      .or(z.literal(""))
      .transform((value) => (value ? value.toLowerCase() : undefined)),
    phone: nullableOptionalString,
    country: nullableOptionalString,
    status: clientStatusEnum.default("LEAD"),
    notes: nullableOptionalString,
    assignedUserId: nullableOptionalString,
  }),
});

export const updateClientSchema = z.object({
  params: z.object({
    id: z.string().trim().min(1),
  }),
  body: z
    .object({
      fullName: z.string().trim().min(2).optional(),
      company: nullableOptionalString,
      email: z
        .string()
        .trim()
        .email("Enter a valid email address")
        .optional()
        .or(z.literal(""))
        .transform((value) => (value ? value.toLowerCase() : undefined)),
      phone: nullableOptionalString,
      country: nullableOptionalString,
      status: clientStatusEnum.optional(),
      notes: nullableOptionalString,
      assignedUserId: nullableOptionalString,
    })
    .refine((value) => Object.keys(value).length > 0, {
      message: "At least one field must be provided",
    }),
});

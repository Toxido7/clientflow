import { z } from "zod";

const roleEnum = z.enum(["ADMIN", "STAFF"]);

export const listUsersSchema = z.object({
  query: z.object({
    search: z.string().trim().optional(),
    role: roleEnum.optional(),
    isActive: z
      .enum(["true", "false"])
      .optional()
      .transform((value) => {
        if (value === undefined) return undefined;
        return value === "true";
      }),
  }),
});

export const userIdParamsSchema = z.object({
  params: z.object({
    id: z.string().trim().min(1),
  }),
});

export const updateUserRoleSchema = z.object({
  params: z.object({
    id: z.string().trim().min(1),
  }),
  body: z.object({
    role: roleEnum,
  }),
});

export const updateUserStatusSchema = z.object({
  params: z.object({
    id: z.string().trim().min(1),
  }),
  body: z.object({
    isActive: z.boolean(),
  }),
});

export const updateCurrentUserSchema = z.object({
  body: z.object({
    name: z.string().trim().min(2, "Name must be at least 2 characters"),
    email: z.string().trim().email("Enter a valid email address"),
  }),
});

export const updateCurrentUserPasswordSchema = z.object({
  body: z.object({
    currentPassword: z.string().min(8, "Current password must be at least 8 characters"),
    newPassword: z.string().min(8, "New password must be at least 8 characters"),
  }),
});

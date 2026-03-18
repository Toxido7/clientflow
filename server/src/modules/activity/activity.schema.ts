import { z } from "zod";

export const listActivitySchema = z.object({
  query: z.object({
    limit: z.coerce.number().int().positive().max(100).optional(),
    action: z.string().trim().optional(),
    entityType: z.string().trim().optional(),
  }),
});

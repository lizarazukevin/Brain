import { z } from "zod";

import { isoDate, publishableSchema } from "#/api/schemas/shared.ts";

export const blogSchema = z
  .object({
    id: z.number().int(),
    title: z.string(),
    created_at: isoDate,
    content: z.string(),
  })
  .extend(publishableSchema.shape);

export const blogListSchema = z.array(blogSchema);

export type Blog = z.infer<typeof blogSchema>;

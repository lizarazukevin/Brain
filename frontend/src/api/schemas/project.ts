import { z } from "zod";

import {
  isoDate,
  skillSchema,
  attachmentsSchema,
  publishableSchema,
} from "#/api/schemas/shared.ts";

export const projectSchema = z
  .object({
    id: z.number().int(),
    name: z.string(),
    start_date: isoDate,
    end_date: isoDate.nullable(),
    objective: z.string(),
    description: z.string(),
    logo_url: z.string(),
    order: z.number().int(),
    skills: z.array(skillSchema),
  })
  .extend(publishableSchema.shape)
  .extend(attachmentsSchema.shape);

export const projectListSchema = z.array(projectSchema);

export type Project = z.infer<typeof projectSchema>;

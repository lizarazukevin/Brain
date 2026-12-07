import { z } from "zod";

import {
  isoDate,
  skillSchema,
  attachmentsSchema,
  publishableSchema,
} from "#/api/schemas/shared.ts";

export const workExperienceSchema = z
  .object({
    id: z.number().int(),
    company: z.string(),
    location: z.string(),
    role: z.string(),
    employment_type: z.enum([
      "full_time",
      "part_time",
      "internship",
      "design_team",
      "research",
      "executive",
      "teaching",
      "volunteer",
    ]),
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

export const workExperienceListSchema = z.array(workExperienceSchema);

export type WorkExperience = z.infer<typeof workExperienceSchema>;

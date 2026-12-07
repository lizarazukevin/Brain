import { z } from "zod";

import {
  isoDate,
  skillSchema,
  attachmentsSchema,
  publishableSchema,
} from "#/api/schemas/shared.ts";

export const educationSchema = z
  .object({
    id: z.number().int(),
    institution: z.string(),
    location: z.string(),
    degree_level: z.enum([
      "high_school",
      "associate",
      "bachelor",
      "master",
      "doctorate",
      "professional",
    ]),
    degree_title: z.string(),
    major: z.string(),
    minor: z.string(),
    start_date: isoDate,
    end_date: isoDate.nullable(),
    gpa: z.number().nullable(),
    order: z.number().int(),
    description: z.string(),
    logo_url: z.string(),
    skills: z.array(skillSchema),
  })
  .extend(publishableSchema.shape)
  .extend(attachmentsSchema.shape);

export const educationListSchema = z.array(educationSchema);

export type Education = z.infer<typeof educationSchema>;

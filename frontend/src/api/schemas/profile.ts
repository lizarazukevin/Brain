import { z } from "zod";

export const profileSchema = z.object({
  id: z.number().int(),
  name: z.string(),
  tagline: z.string(),
  bio: z.string(),
  avatar: z.string().nullable(),
  resume: z.string().nullable(),
  linkedin_url: z.string(),
  github_url: z.string(),
  medium_url: z.string(),
  email: z.string(),
});

export type Profile = z.infer<typeof profileSchema>;

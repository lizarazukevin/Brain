import { z } from "zod";

export const githubStatsSchema = z.object({
  repos: z.number().int().nullable(),
  prs: z.number().int().nullable(),
});

export const mediumStatsSchema = z.object({
  articles: z.number().int().nullable(),
});

export const statsSchema = z.object({
  github: githubStatsSchema.nullable(),
  medium: mediumStatsSchema.nullable(),
});

export type GithubStats = z.infer<typeof githubStatsSchema>;
export type MediumStats = z.infer<typeof mediumStatsSchema>;
export type Stats = z.infer<typeof statsSchema>;

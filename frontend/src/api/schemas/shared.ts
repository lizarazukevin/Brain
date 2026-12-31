import { z } from "zod";

/** For Django DateField: "YYYY-MM-DD". */
export const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "expected YYYY-MM-DD");

/** For Django DateTimeField: "YYYY-MM-DDTHH:MM:SSZ" or with an offset. */
export const isoDateTime = z.iso.datetime({ offset: true });

export const skillSchema = z.object({
  id: z.number().int(),
  name: z.string(),
  category: z.string(),
});

export const linkSchema = z.object({
  title: z.string(),
  url: z.string(),
  kind: z.enum(["repo", "paper", "article", "demo", "other"]),
});

export const mediaSchema = z.object({
  image: z.string(),
  caption: z.string(),
});

export const fileSchema = z.object({
  title: z.string(),
  file: z.string(),
});

export const attachmentsSchema = z.object({
  links: z.array(linkSchema),
  media: z.array(mediaSchema),
  files: z.array(fileSchema),
});

export const publishableSchema = z.object({
  url: z.string(),
  slug: z.string(),
  status: z.enum(["draft", "pending", "active", "completed", "inactive"]),
});

export type Skill = z.infer<typeof skillSchema>;
export type Link = z.infer<typeof linkSchema>;
export type Media = z.infer<typeof mediaSchema>;
export type File = z.infer<typeof fileSchema>;
export type Attachments = z.infer<typeof attachmentsSchema>;
export type Publishable = z.infer<typeof publishableSchema>;

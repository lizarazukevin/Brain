import { z } from "zod";

import { isoDateTime, publishableSchema } from "./shared";

export const photoSchema = z.object({
  id: z.number().int(),
  name: z.string(),
  caption: z.string(),
  captured_at: isoDateTime,
  location: z.string(),
  width: z.number().int(),
  height: z.number().int(),
  large: z.string(),
  thumb: z.string(),
  camera_label: z.string(),
  lens_model: z.string(),
  focal_length_mm: z.number().nullable(),
  aperture: z.number().nullable(),
  shutter_speed: z.string(),
  iso: z.number().int().nullable(),
});

export const albumSchema = publishableSchema.extend({
  title: z.string(),
  description: z.string(),
  cover: z.string(),
  photo_count: z.number().int(),
  started_at: isoDateTime,
  ended_at: isoDateTime,
});

export const albumListSchema = z.array(albumSchema);
export const albumDetailSchema = albumSchema.extend({ photos: z.array(photoSchema) });

export type Photo = z.infer<typeof photoSchema>;
export type Album = z.infer<typeof albumSchema>;
export type AlbumDetail = z.infer<typeof albumDetailSchema>;

import type { Skill, Attachments, Publishable } from "#/api/schemas";
import type { PillStyle } from "./pillStyle";

export type { Link, Media, File } from "#/api/schemas/shared";

export type TimelineType = "experience" | "project" | "education";
export type TimelineFilterOption = TimelineType | "all";

export interface TimelineItem extends Publishable, Attachments {
  id: string;
  type: TimelineType;
  title: string;
  subtitle: string;
  startDate: string;
  endDate: string | null;
  location: string;
  summary: string;
  description: string;
  skills: Skill[];
  employmentType?: string;
  glowColor: string;
  logoUrl: string | null;
  details?: { label: string; value: string }[];
  pill: PillStyle;
}

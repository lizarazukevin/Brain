import type { TimelineItem } from "./types";

/** The whole pill palette: work, school, projects. */
const WORK = "var(--color-neptune)";
const SCHOOL = "var(--color-llama)";
const BUILD = "var(--color-offwhite)";

export const PILL_TYPE_LEGEND = [
  { name: "work", color: WORK },
  { name: "school", color: SCHOOL },
  { name: "project", color: BUILD },
];

export type PillStyle = { label: string; title: string; color: string };

/** Type-chip labels plus their expanded meaning, keyed by lowercased slug. */
export const PILL_STYLES: Record<string, PillStyle> = {
  full_time: { label: "FT", title: "Full-Time", color: WORK },
  part_time: { label: "PT", title: "Part-Time", color: WORK },
  internship: { label: "INTERN", title: "Internship", color: WORK },
  research: { label: "RESEARCH", title: "Research", color: WORK },
  design_team: { label: "TEAM", title: "Design Team", color: BUILD },
  executive: { label: "EXEC", title: "Executive", color: WORK },
  degree: { label: "DEGREE", title: "Degree", color: SCHOOL },
  project: { label: "PROJECT", title: "Project", color: BUILD },
  experience: { label: "ROLE", title: "Role", color: WORK },
  education: { label: "EDUCATION", title: "Education", color: SCHOOL },
};

export function getPillStyle(item: Pick<TimelineItem, "type" | "employmentType">): PillStyle {
  const key = item.employmentType?.trim().toLowerCase() || item.type;
  const known = PILL_STYLES[key];
  if (known) return known;
  const label = key.toUpperCase();
  return { label, title: label, color: PILL_STYLES[item.type].color };
}

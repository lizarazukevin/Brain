import type { TimelineItem } from "./types";

/** Type-chip labels plus their expanded meaning, keyed by lowercased slug. */
export const TYPE_PILLS: Record<string, { label: string; title: string }> = {
  full_time: { label: "FT", title: "Full-Time" },
  part_time: { label: "PT", title: "Part-Time" },
  internship: { label: "INTERN", title: "Internship" },
  research: { label: "RESEARCH", title: "Research" },
  design_team: { label: "TEAM", title: "Design Team" },
  executive: { label: "EXEC", title: "Executive" },
  degree: { label: "DEGREE", title: "Degree" },
  project: { label: "PROJECT", title: "Project" },
  experience: { label: "ROLE", title: "Role" },
  education: { label: "EDUCATION", title: "Education" },
};

export function getTypePill(item: TimelineItem): { label: string; title: string } {
  const key = item.employmentType?.trim().toLowerCase() || item.type;
  const known = TYPE_PILLS[key];
  const label = known?.label ?? key.toUpperCase();
  return { label, title: known?.title ?? label };
}

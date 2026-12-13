/** Header numbers for the timeline and detail pages. */
import type { Stat } from "#/layout";
import type { TimelineItem } from "./types";

const YEAR_MS = 365.25 * 24 * 60 * 60 * 1000;
const MONTH_MS = 30.44 * 864e5;

/** Comprehensive summary of all careers experiences on a timeline. */
export function timelineStats(items: readonly TimelineItem[]): Stat[] {
  const jobs = items.filter((i) => i.type === "experience");
  const count = (type: TimelineItem["type"]) => items.filter((i) => i.type === type).length;
  const earliest = Math.min(...jobs.map((j) => Date.parse(j.startDate)));

  return [
    { label: "Yrs Exp", value: jobs.length ? Math.floor((Date.now() - earliest) / YEAR_MS) : 0 },
    { label: "Roles", value: count("experience") },
    { label: "Projects", value: count("project") },
    { label: "Degrees", value: count("education") },
    { label: "Skills", value: new Set(items.flatMap((i) => i.skills.map((s) => s.id))).size },
  ];
}

/** Role-specific numbers for the header; zero-valued stats are hidden. */
export function detailStats(item: TimelineItem): Stat[] {
  const end = item.endDate ? Date.parse(item.endDate) : Date.now();
  const months = Math.max(1, Math.round((end - Date.parse(item.startDate)) / MONTH_MS));
  const gpa = item.details?.find((d) => d.label === "GPA")?.value;

  const stats: Stat[] = [
    months >= 12
      ? { label: "Yrs", value: (months / 12).toFixed(1).replace(/\.0$/, "") }
      : { label: "Mos", value: months },
    { label: "Skills", value: item.skills.length },
    { label: "Assets", value: item.links.length + item.files.length },
    { label: "Images", value: item.media.length },
  ];
  if (gpa) stats.push({ label: "GPA", value: gpa });
  return stats.filter((s) => String(s.value) !== "0");
}

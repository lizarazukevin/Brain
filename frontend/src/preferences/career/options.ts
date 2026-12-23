import type { TimelineFilter } from "#/components/career/data/types";

export type TimelineViewMode = "grid" | "list";
export type TimelineSortOrder = "newest" | "oldest";

export const PREF_COOKIES = {
  view: "timeline-view",
  sort: "timeline-sort",
  filter: "timeline-filter",
} as const;

const oneOf =
  <T extends string>(options: readonly T[], fallback: T) =>
  (value: unknown): T =>
    options.find((option) => option === value) ?? fallback;

export const parseTimelineViewMode = oneOf<TimelineViewMode>(["grid", "list"], "grid");
export const parseSortOrder = oneOf<TimelineSortOrder>(["newest", "oldest"], "newest");
export const parseFilter = oneOf<TimelineFilter>(
  ["all", "experience", "project", "education"],
  "all",
);

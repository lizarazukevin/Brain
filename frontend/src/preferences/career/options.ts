import { oneOf } from "../oneOf";
import { parseSortOrder } from "../sortOrder";

import type { TimelineFilterOption } from "#/components/career/data/types";

export type TimelineViewMode = "grid" | "list";

export const CAREER_PREF_COOKIES = {
  view: "timeline-view",
  sort: "timeline-sort",
  filter: "timeline-filter",
} as const;

export const CAREER_PREF_PARSERS = {
  view: oneOf<TimelineViewMode>(["grid", "list"], "grid"),
  sort: parseSortOrder,
  filter: oneOf<TimelineFilterOption>(["all", "experience", "project", "education"], "all"),
};

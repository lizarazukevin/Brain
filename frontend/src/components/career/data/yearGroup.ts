/** Pure filtering, grouping and labeling of timeline items by year. */
import { currentYear, yearOf } from "#/lib/dates";

import type { TimelineItem, TimelineFilterOption } from "./types";

export type YearEntry = { item: TimelineItem; continued: boolean };
export type YearGroup = { year: number; entries: YearEntry[] };

export function countByType(items: readonly TimelineItem[]) {
  const counts: Record<TimelineFilterOption, number> = {
    all: items.length,
    experience: 0,
    project: 0,
    education: 0,
  };
  for (const item of items) counts[item.type]++;
  return counts;
}

/** Newest year first. Each item appears in every year from its start to its end (or now). */
export function groupByYear(items: readonly TimelineItem[]): YearGroup[] {
  const thisYear = currentYear();
  const sorted = [...items].sort((a, b) => Date.parse(b.startDate) - Date.parse(a.startDate));
  const groups = new Map<number, YearEntry[]>();

  for (const item of sorted) {
    const first = yearOf(item.startDate);
    const last = Math.max(first, item.endDate ? yearOf(item.endDate) : thisYear);
    for (let year = first; year <= last; year++) {
      const entries = groups.get(year) ?? [];
      entries.push({ item, continued: year > first });
      groups.set(year, entries);
    }
  }

  return [...groups].sort(([a], [b]) => b - a).map(([year, entries]) => ({ year, entries }));
}

/** The year groups for the current filter and sort. */
export function selectYears(
  items: readonly TimelineItem[],
  filter: TimelineFilterOption,
  newestFirst: boolean,
): YearGroup[] {
  const visible = filter === "all" ? items : items.filter((i) => i.type === filter);
  const groups = groupByYear(visible);
  if (newestFirst) return groups;

  return groups.reverse().map((group) => ({ ...group, entries: group.entries.reverse() }));
}

/** NOW / LATEST on the newest year, ORIGIN on the oldest, else null. */
export function makeMarkerFor(years: YearGroup[]) {
  const nums = years.map((g) => g.year);
  const newest = Math.max(...nums);
  const oldest = Math.min(...nums);
  const thisYear = currentYear();

  return (year: number) => {
    if (year === newest) return year === thisYear ? "NOW" : "LATEST";
    return year === oldest ? "ORIGIN" : null;
  };
}

/** For the list: each item appears only under the year it started. Drops on empty years. */
export function groupByStartYear(years: YearGroup[]) {
  return years
    .map(({ year, entries }) => ({
      year,
      items: entries.filter((entry) => !entry.continued).map((entry) => entry.item),
    }))
    .filter((group) => group.items.length > 0);
}

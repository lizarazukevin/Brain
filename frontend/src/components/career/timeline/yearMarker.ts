import type { YearGroup } from "../timeline-data/timeline";

/** NOW / LATEST on the newest year, ORIGIN on the oldest, else null. */
export function makeMarkerFor(years: YearGroup[]) {
  const nums = years.map((g) => g.year);
  const newest = Math.max(...nums);
  const oldest = Math.min(...nums);
  return (year: number) => {
    if (year === newest) return year === new Date().getFullYear() ? "NOW" : "LATEST";
    return year === oldest ? "ORIGIN" : null;
  };
}

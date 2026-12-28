/**
 * Dates are "YYYY-MM-DD", which JS parses as UTC. Every formatter here
 * pins timeZone to UTC, otherwise US timezones shift 1 Jan to 31 Dec.
 */
const shortMonthYear = new Intl.DateTimeFormat("en-US", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

const numericMonthYear = new Intl.DateTimeFormat("en-US", {
  month: "2-digit",
  year: "numeric",
  timeZone: "UTC",
});

const fullDate = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

const relative = new Intl.RelativeTimeFormat("en", { numeric: "always" });
const DAY_MS = 86_400_000;

export const yearOf = (date: string) => new Date(date).getUTCFullYear();
export const currentYear = () => new Date().getUTCFullYear();

const formatEnd = (format: Intl.DateTimeFormat, end: string | null) =>
  end ? format.format(new Date(end)) : "PRESENT";

function rangeFormatter(format: Intl.DateTimeFormat) {
  return (start: string, end: string | null) =>
    `${format.format(new Date(start))} → ${formatEnd(format, end)}`;
}

export const formatNumericDate = (date: string) => numericMonthYear.format(new Date(date));
export const formatEndDate = (end: string | null) => formatEnd(numericMonthYear, end);

/** "May 2024 → Aug 2024", open-ended: "May 2024 → PRESENT" */
export const formatRange = rangeFormatter(shortMonthYear);

/** "05/2024 → 08/2024", open-ended: "05/2024 → PRESENT" */
export const formatNumericRange = rangeFormatter(numericMonthYear);

/** "Dec 24, 2026" */
export const formatDate = (date: string) => fullDate.format(new Date(date));

/** "today", "1 day ago", "3 months ago", counted in UTC days. */
export function formatRelativeDate(date: string, now = Date.now()) {
  const days = Math.floor((now - Date.parse(date)) / DAY_MS);

  if (days <= 0) return "today";
  if (days < 30) return relative.format(-days, "day");
  if (days < 365) return relative.format(-Math.floor(days / 30), "month");
  return relative.format(-Math.floor(days / 365), "year");
}

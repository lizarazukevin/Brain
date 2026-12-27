const DAY_MS = 86_400_000;
const formatter = new Intl.RelativeTimeFormat("en", { numeric: "always" });

/** "today", "1 day ago", "3 months ago". Counts UTC days so server and browser agree. */
export function relativeDate(isoDate: string, now = Date.now()) {
  const days = Math.floor((now - Date.parse(isoDate)) / DAY_MS);

  if (days <= 0) return "today";
  if (days < 30) return formatter.format(-days, "day");
  if (days < 365) return formatter.format(-Math.floor(days / 30), "month");
  return formatter.format(-Math.floor(days / 365), "year");
}

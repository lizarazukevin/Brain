import { useMemo } from "react";
import type { YearGroup } from "../timeline-data/timeline";

type YearRailProps = {
  years: YearGroup[];
  focus: number;
  onSelect: (index: number) => void;
};

/** Position along the spine as the user scrolls through the years. */
export const tickPercent = (index: number, count: number) =>
  count > 1 ? (index / (count - 1)) * 100 : 50;

const SHOW_ALL_UNDER = 8;
const LABEL_EVERY = 5;

/** Newest, oldest, the focused year with its vertical neighbors, and every 5th. */
function visibleIndexes(years: YearGroup[], current: number): Set<number> {
  const n = years.length;
  if (n <= SHOW_ALL_UNDER) return new Set(years.map((_, i) => i));

  const keep = new Set([0, n - 1]); // oldest + newest

  years.forEach((g, i) => {
    if (g.year % LABEL_EVERY !== 0) return;
    if (i > 1 && i < n - 2) keep.add(i); // label every 5th year, away from the anchors
  });

  keep.add(current);
  if (current - 1 >= 0) keep.add(current - 1);
  if (current + 1 < n) keep.add(current + 1);

  return keep;
}

export function YearRail({ years, focus, onSelect }: YearRailProps) {
  const visible = useMemo(() => visibleIndexes(years, focus), [years, focus]);
  const yearNumbers = years.map((g) => g.year);
  const newest = Math.max(...yearNumbers);
  const oldest = Math.min(...yearNumbers);

  const markerFor = (year: number) => {
    if (year === newest) return year === new Date().getFullYear() ? "NOW" : "LATEST";
    return year === oldest ? "ORIGIN" : null;
  };

  return (
    <nav aria-label="Jump to year" className="relative w-9 shrink-0 border-space-border/30 lg:w-14">
      <ul className="absolute inset-y-2.5 w-full">
        {years.map((group, i) => {
          if (!visible.has(i)) return null;
          const active = i === focus;
          const marker = markerFor(group.year);
          return (
            <li
              key={group.year}
              className="absolute flex w-full -translate-y-1/2 justify-center"
              style={{ top: `${tickPercent(i, years.length)}%` }}
            >
              <button
                type="button"
                onClick={() => onSelect(i)}
                aria-current={active ? "true" : undefined}
                className={`relative cursor-pointer font-bold leading-none hover:text-offwhite focus-visible:outline-none focus-visible:text-offwhite ${
                  active
                    ? "text-xl text-gold [text-shadow:0_0_10px_rgba(173,139,92,0.9)]"
                    : "text-sm text-gold [text-shadow:0_0_6px_rgba(173,139,92,0.55)]"
                }`}
              >
                {group.year}
                {marker && (
                  <span
                    className={`absolute left-1/2 -translate-x-1/2 text-[12px] font-semibold tracking-widest text-llama ${
                      i === 0 ? "bottom-full mb-1" : "top-full mt-1"
                    }`}
                  >
                    {marker}
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

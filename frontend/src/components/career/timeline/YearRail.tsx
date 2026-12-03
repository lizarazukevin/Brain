import { useMemo } from "react";
import type { YearGroup } from "../timeline-data/timeline";
import { makeMarkerFor } from "./yearMarker";

type YearRailProps = {
  years: YearGroup[];
  focus: number;
  onSelect: (index: number) => void;
};

/** Position along the spine as the user scrolls through the years. */
export const tickPercent = (index: number, count: number) =>
  count > 1 ? (index / (count - 1)) * 100 : 50;

const SHOW_ALL_UNDER = 2; // increase to show all years
const LABEL_EVERY = 0; // increase to include intermediary tick

/** Newest, oldest, the focused year with its vertical neighbors, and every 5th. */
function visibleIndexes(years: YearGroup[], current: number): Set<number> {
  const n = years.length;
  if (n <= SHOW_ALL_UNDER) return new Set(years.map((_, i) => i));

  const keep = new Set([0, n - 1]); // oldest + newest

  years.forEach((g, i) => {
    if (g.year % LABEL_EVERY !== 0) return;
    if (i > 1 && i < n - 2) keep.add(i);
  });

  keep.add(current);

  return keep;
}

export function YearRail({ years, focus, onSelect }: YearRailProps) {
  const visible = useMemo(() => visibleIndexes(years, focus), [years, focus]);
  const markerFor = makeMarkerFor(years);

  return (
    <nav aria-label="Jump to year" className="relative w-9 shrink-0 border-space-border/30 lg:w-14">
      <ul className="absolute inset-y-2.5 w-full short:inset-y-10">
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
                    : "text-sm text-gold/50 [text-shadow:0_0_6px_rgba(173,139,92,0.55)]"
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

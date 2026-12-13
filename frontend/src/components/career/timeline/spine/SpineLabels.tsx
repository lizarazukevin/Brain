import { Fragment, useMemo } from "react";

import { makeMarkerFor } from "../../data/yearGroup";
import { percentOf } from "./spineMath";

import type { YearGroup } from "../../data/yearGroup";
import type { Axis } from "../scroll/useTimelineScroll";

type SpineLabelsProps = {
  /** "y" is a column beside the track; "x" flanks it, and needs a flex row parent. */
  axis?: Axis;
  years: YearGroup[];
  focus: number;
  onSelect: (index: number) => void;
};

/** Year jump buttons for the spine, with their NOW / LATEST / ORIGIN tags. */
export function SpineLabels({ axis = "y", years, focus, onSelect }: SpineLabelsProps) {
  const count = years.length;
  const markerFor = useMemo(() => makeMarkerFor(years), [years]);

  if (axis === "x") {
    const endLabel = (i: number, align: string) => {
      const { year } = years[i];
      const marker = markerFor(year);
      return (
        <button
          type="button"
          onClick={() => onSelect(i)}
          aria-current={i === focus ? "true" : undefined}
          className={`flex w-11 shrink-0 cursor-pointer flex-col gap-0.5 leading-none [text-shadow:0_0_6px_rgba(209,104,52,0.8)] ${align}`}
        >
          <span className="text-sm font-bold text-gold/80">{year}</span>
          {marker && (
            <span className="text-[8px] font-semibold tracking-widest text-llama">{marker}</span>
          )}
        </button>
      );
    };

    return (
      <Fragment>
        {endLabel(0, "order-first items-start")}
        {endLabel(count - 1, "order-last items-end")}
      </Fragment>
    );
  }

  // The column only has room for the two ends and the year in focus.
  const visible = new Set([0, count - 1, focus]);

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
              style={{ top: `${percentOf(i, count)}%` }}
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

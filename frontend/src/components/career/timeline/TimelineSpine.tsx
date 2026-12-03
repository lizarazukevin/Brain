import { useRef } from "react";
import type { CSSProperties } from "react";
import type { YearGroup } from "../timeline-data/timeline";
import { Playhead } from "./Playhead";
import type { Axis, TimelineDrag } from "./useTimelineScroll";

type TimelineSpineProps = {
  /** "y" is the desktop gutter; "x" is the phone strip. */
  axis?: Axis;
  years: YearGroup[];
  focus: number;
  drag: TimelineDrag;
  scrollToIndex: (index: number) => void;
};

/** Every dot is centered on the line; only the main-axis style moves it. */
const DOT = "absolute top-1/2 left-1/2 -translate-1/2 rounded-full";
const EDGE = `${DOT} size-2 bg-llama shadow-[0_0_8px_rgba(209,104,52,0.8)]`;

const percentOf = (i: number, n: number) => (n > 1 ? (i / (n - 1)) * 100 : 50);

/**
 * Hairline with one tick per year (equal segments), orange end nodes, and the
 * draggable black hole riding `--progress`. The ends are the first and last
 * tick, so nothing is drawn on top of them.
 */
export function TimelineSpine({
  axis = "y",
  years,
  focus,
  drag,
  scrollToIndex,
}: TimelineSpineProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const vertical = axis === "y";
  const n = years.length;
  const along = (pct: number): CSSProperties =>
    vertical ? { top: `${pct}%` } : { left: `${pct}%` };

  return (
    <div className={vertical ? "relative h-full" : "relative h-8 w-full"}>
      <div
        ref={trackRef}
        className={
          vertical ? "absolute inset-y-2.5 w-full short:inset-y-5" : "absolute inset-x-3 h-full"
        }
      >
        <span
          aria-hidden
          className={`absolute bg-llama/60 ${
            vertical
              ? "inset-y-0 left-1/2 w-0.5 -translate-x-1/2"
              : "inset-x-0 top-1/2 h-0.5 -translate-y-1/2"
          }`}
        />

        {years.map((group, i) => {
          const edge = i === 0 || i === n - 1;
          return (
            <span
              key={group.year}
              aria-hidden
              className={
                edge ? EDGE : `${DOT} ${i === focus ? "size-2 bg-llama" : "size-1.5 bg-gold/50"}`
              }
              style={along(percentOf(i, n))}
            />
          );
        })}

        <Playhead
          axis={axis}
          years={years}
          focus={focus}
          trackRef={trackRef}
          drag={drag}
          scrollToIndex={scrollToIndex}
        />
      </div>
    </div>
  );
}

import { useRef } from "react";

import { Playhead } from "./Playhead";
import { percentOf } from "./spineMath";

import type { YearGroup } from "../../data/yearGroup";
import type { Axis, TimelineDrag } from "../scroll/useTimelineScroll";
import type { CSSProperties, MouseEvent } from "react";

type SpineTrackProps = {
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

/**
 * Hairline with one tick per year (equal segments), orange end nodes, and the
 * draggable black hole riding `--progress`. The ends are the first and last
 * tick, so nothing is drawn on top of them.
 */
export function SpineTrack({ axis = "y", years, focus, drag, scrollToIndex }: SpineTrackProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const vertical = axis === "y";
  const count = years.length;
  const along = (pct: number): CSSProperties =>
    vertical ? { top: `${pct}%` } : { left: `${pct}%` };

  function jumpToNearest(e: MouseEvent<HTMLDivElement>) {
    const track = trackRef.current;
    if (!track || count < 2) return;

    const rect = track.getBoundingClientRect();
    const fraction = vertical
      ? (e.clientY - rect.top) / rect.height
      : (e.clientX - rect.left) / rect.width;

    const index = Math.round(Math.min(Math.max(fraction, 0), 1) * (count - 1));
    scrollToIndex(index);
  }

  return (
    <div className={vertical ? "relative h-full" : "relative h-8 w-full"}>
      <div
        ref={trackRef}
        onClick={jumpToNearest}
        className={`cursor-pointer ${
          vertical ? "absolute inset-y-2.5 w-full short:inset-y-5" : "absolute inset-x-3 h-full"
        }`}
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
          const edge = i === 0 || i === count - 1;
          return (
            <span
              key={group.year}
              aria-hidden
              className={
                edge ? EDGE : `${DOT} ${i === focus ? "size-2 bg-llama" : "size-1.5 bg-gold/50"}`
              }
              style={along(percentOf(i, count))}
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

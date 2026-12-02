import { useRef } from "react";
import type { YearGroup } from "../timeline-data/timeline";
import { tickPercent } from "./YearRail";
import { Playhead } from "./Playhead";
import type { TimelineDrag } from "./useTimelineScroll";

type TimelineSpineProps = {
  years: YearGroup[];
  focus: number;
  drag: TimelineDrag;
  scrollToIndex: (index: number) => void;
};

const NODE =
  "absolute left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-llama shadow-[0_0_8px_rgba(209,104,52,0.8)]";

/**
 * Hairline with start/end nodes, one tick per year (equal segments, matching the
 * year rail), and the draggable black hole riding `--progress`.
 */
export function TimelineSpine({ years, focus, drag, scrollToIndex }: TimelineSpineProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  return (
    <div className="relative h-full">
      <div ref={trackRef} className="absolute inset-y-2.5 w-full">
        <span
          aria-hidden
          className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-llama/60"
        />
        <span aria-hidden className={`${NODE} top-0 -translate-y-1/2`} />
        <span aria-hidden className={`${NODE} bottom-0 translate-y-1/2`} />

        {years.map((group, i) => (
          <span
            key={group.year}
            aria-hidden
            className={`absolute left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full ${
              i === focus ? "size-1.5 bg-llama" : "size-1 bg-gold/80"
            }`}
            style={{ top: `${tickPercent(i, years.length)}%` }}
          />
        ))}

        <Playhead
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

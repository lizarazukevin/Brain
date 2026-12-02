import type { YearGroup } from "../timeline-data/timeline";
import { tickPercent } from "./YearRail";

type TimelineSpineProps = {
  years: YearGroup[];
  focus: number;
};

const NODE =
  "absolute left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-llama shadow-[0_0_8px_rgba(209,104,52,0.8)]";

/**
 * Hairline with start/end nodes, one tick per year (equal segments, matching the
 * year rail), and a black hole centered on the currently focused year.
 */
export function TimelineSpine({ years, focus }: TimelineSpineProps) {
  return (
    <div aria-hidden className="relative h-full">
      <div className="absolute inset-y-2.5 w-full">
        <span className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-llama/60" />
        <span className={`${NODE} top-0 -translate-y-1/2`} />
        <span className={`${NODE} bottom-0 translate-y-1/2`} />

        {years.map((group, i) => (
          <span
            key={group.year}
            className={`absolute left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full ${
              i === focus ? "size-1.5 bg-llama" : "size-1 bg-gold/80"
            }`}
            style={{ top: `${tickPercent(i, years.length)}%` }}
          />
        ))}

        <span
          className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2"
          style={{ top: `${tickPercent(focus, years.length)}%` }}
        >
          <span className="black-hole block" />
        </span>
      </div>
    </div>
  );
}

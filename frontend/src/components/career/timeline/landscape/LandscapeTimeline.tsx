import type { ReactNode } from "react";
import { YearSection } from "../YearSection";
import { TimelineSpine } from "../TimelineSpine";
import { useTimelineScroll } from "../useTimelineScroll";
import { LandscapeHeader } from "./LandscapeHeader";
import type { YearGroup } from "../../timeline-data/timeline";
import { YearRail } from "#/components/career/timeline/YearRail.tsx";

type LandscapeTimelineProps = { years: YearGroup[]; controls: ReactNode };

/** Short landscape screens: header, then spine | cards | stacked icon controls. */
export function LandscapeTimeline({ years, controls }: LandscapeTimelineProps) {
  const layoutKey = years.map((g) => g.year).join(",");
  const { shellRef, scrollRef, focus, scrollToIndex, drag } = useTimelineScroll(layoutKey);
  const n = years.length;

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <LandscapeHeader
        year={years[focus]?.year}
        canPrev={focus > 0}
        canNext={focus < n - 1}
        onPrev={() => scrollToIndex(focus - 1)}
        onNext={() => scrollToIndex(focus + 1)}
      />

      <div ref={shellRef} className="flex min-h-0 flex-1 p-5 gap-2">
        <YearRail years={years} focus={focus} onSelect={scrollToIndex} />

        <div className="relative w-10 shrink-0">
          <TimelineSpine years={years} focus={focus} drag={drag} scrollToIndex={scrollToIndex} />
        </div>

        <div
          ref={scrollRef}
          className="relative min-h-0 min-w-0 flex-1 snap-y snap-proximity scroll-pt-2 overflow-y-auto hide-scrollbar data-dragging:snap-none"
        >
          {n === 0 ? (
            <div className="flex h-full items-center justify-center text-sm text-gold/50">
              No records found for this filter.
            </div>
          ) : (
            <div
              className="flex flex-col gap-3 py-2"
              style={{ paddingBottom: "calc(0.5rem + var(--tail, 0px))" }}
            >
              {years.map((group, index) => (
                <YearSection
                  key={group.year}
                  group={group}
                  index={index}
                  onSelect={scrollToIndex}
                />
              ))}
            </div>
          )}
        </div>

        <div className="flex shrink-0 flex-col items-center gap-2">{controls}</div>
      </div>
    </div>
  );
}

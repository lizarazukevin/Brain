import type { ReactNode } from "react";
import { TimelineSpine } from "../TimelineSpine";
import { useDragScroll } from "../useDragScroll";
import { useTimelineScroll } from "../useTimelineScroll";
import { makeMarkerFor } from "../yearMarker";
import { EndLabel } from "./EndLabel";
import { YearHeader } from "../YearHeader";
import { PhoneYearPanel } from "./PhoneYearPanel";
import type { YearGroup } from "../../timeline-data/timeline";

type PhoneTimelineProps = { years: YearGroup[]; controls: ReactNode };

export function PhoneTimeline({ years, controls }: PhoneTimelineProps) {
  const layoutKey = years.map((g) => g.year).join(",");
  const { shellRef, scrollRef, focus, scrollToIndex, drag } = useTimelineScroll(layoutKey, "x");
  const dragScroll = useDragScroll();
  const n = years.length;

  if (n === 0) {
    return (
      <>
        <div className="mb-3 flex shrink-0 items-center justify-end gap-2">{controls}</div>
        <div className="flex flex-1 items-center justify-center text-sm text-gold/50">
          No records found for this filter.
        </div>
      </>
    );
  }

  const markerFor = makeMarkerFor(years);
  const first = years[0].year;
  const last = years[n - 1].year;

  return (
    <div ref={shellRef} className="flex min-h-0 flex-1 flex-col">
      <YearHeader
        year={years[focus]?.year}
        controls={controls}
        yearClassName="text-gold [text-shadow:0_0_12px_rgba(209,104,52,0.7)]"
        canPrev={focus > 0}
        canNext={focus < n - 1}
        onPrev={() => scrollToIndex(focus - 1)}
        onNext={() => scrollToIndex(focus + 1)}
      />

      <div className="mb-5 flex shrink-0 items-center gap-3">
        <EndLabel year={first} tag={markerFor(first)} align="left" />
        <div className="min-w-0 flex-1">
          <TimelineSpine
            axis="x"
            years={years}
            focus={focus}
            drag={drag}
            scrollToIndex={scrollToIndex}
          />
        </div>
        <EndLabel year={last} tag={markerFor(last)} align="right" />
      </div>

      <div
        ref={scrollRef}
        {...dragScroll}
        className="relative flex min-h-0 flex-1 cursor-grab snap-x snap-mandatory gap-2 overflow-x-auto overscroll-x-contain pr-8 hide-scrollbar select-none active:cursor-grabbing active:snap-none"
      >
        {years.map((group, index) => (
          <PhoneYearPanel key={group.year} group={group} index={index} />
        ))}
      </div>
    </div>
  );
}

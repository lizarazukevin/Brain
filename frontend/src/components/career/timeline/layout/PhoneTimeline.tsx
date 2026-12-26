import { type ReactNode } from "react";

import { ColorKey } from "../ColorKey";
import { useDragScroll } from "../scroll/useDragScroll";
import { useTimelineScroll } from "../scroll/useTimelineScroll";
import { SpineLabels, SpineTrack } from "../spine";
import { YearArrow } from "../year/YearArrow";
import { YearColumn } from "../year/YearColumn";

import type { TimelineLayoutProps } from "./types";

type PhoneHeaderProps = {
  year: number | undefined;
  controls: ReactNode;
  canPrev: boolean;
  canNext: boolean;
  onPrev: () => void;
  onNext: () => void;
};

function PhoneTimelineHeader({
  year,
  controls,
  canPrev,
  canNext,
  onPrev,
  onNext,
}: PhoneHeaderProps) {
  return (
    <div className="relative z-10 mb-3 flex shrink-0 items-center justify-between gap-2">
      <div className="flex items-center gap-3">
        <span
          aria-live="polite"
          className="min-w-[4ch] text-4xl leading-none font-extrabold tracking-tight text-gold [text-shadow:0_0_12px_rgba(209,104,52,0.7)]"
        >
          {year}
        </span>
        <div className="flex gap-1">
          <YearArrow label="Previous year" direction="left" disabled={!canPrev} onClick={onPrev} />
          <YearArrow label="Next year" direction="right" disabled={!canNext} onClick={onNext} />
        </div>
      </div>
      {controls}
    </div>
  );
}

/** Header, horizontal spine, color key, then one year per screen, swiped sideways. */
export function PhoneTimeline({ years, controls }: TimelineLayoutProps) {
  const { shellRef, scrollRef, focus, scrollToIndex, drag } = useTimelineScroll(years, "x");
  const dragScroll = useDragScroll();

  return (
    <div ref={shellRef} className="flex min-h-0 flex-1 flex-col">
      <PhoneTimelineHeader
        year={years[focus]?.year}
        controls={controls}
        canPrev={focus > 0}
        canNext={focus < years.length - 1}
        onPrev={() => scrollToIndex(focus - 1)}
        onNext={() => scrollToIndex(focus + 1)}
      />

      <div className="mb-3 flex shrink-0 items-center gap-3">
        <SpineLabels axis="x" years={years} focus={focus} onSelect={scrollToIndex} />
        <div className="min-w-0 flex-1">
          <SpineTrack
            axis="x"
            years={years}
            focus={focus}
            drag={drag}
            scrollToIndex={scrollToIndex}
          />
        </div>
      </div>

      <ColorKey className="mb-6 shrink-0 justify-center sm:hidden" />

      <div
        ref={scrollRef}
        {...dragScroll}
        className="relative flex min-h-0 flex-1 cursor-grab snap-x snap-mandatory gap-2 overflow-x-auto overscroll-x-contain pr-8 hide-scrollbar select-none active:cursor-grabbing active:snap-none"
      >
        {years.map((group, index) => (
          <YearColumn key={group.year} group={group} index={index} />
        ))}
      </div>
    </div>
  );
}

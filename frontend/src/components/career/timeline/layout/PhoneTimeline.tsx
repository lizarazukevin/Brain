import { Fragment, type ReactNode } from "react";

import { useDragScroll } from "../scroll/useDragScroll";
import { useTimelineScroll } from "../scroll/useTimelineScroll";
import { SpineLabels, SpineTrack } from "../spine";
import { YearColumn } from "../year/YearColumn";
import { EmptyTimeline } from "./EmptyTimeline";

import type { TimelineLayoutProps } from "./types";

type PhoneHeaderProps = {
  year: number | undefined;
  controls: ReactNode;
  canPrev: boolean;
  canNext: boolean;
  onPrev: () => void;
  onNext: () => void;
};

const ARROW =
  "flex size-7 items-center justify-center rounded-sm border border-space-border/50 text-gold/70 transition-colors hover:border-llama hover:text-llama disabled:pointer-events-none disabled:opacity-30";

function PhoneTimelineHeader({
  year,
  controls,
  canPrev,
  canNext,
  onPrev,
  onNext,
}: PhoneHeaderProps) {
  return (
    <div className="mb-3 flex shrink-0 items-center justify-between gap-2">
      <div className="flex items-center gap-3">
        <span
          aria-live="polite"
          className="min-w-[4ch] text-4xl leading-none font-extrabold tracking-tight text-gold [text-shadow:0_0_12px_rgba(209,104,52,0.7)]"
        >
          {year}
        </span>
        <div className="flex gap-1">
          <button
            type="button"
            aria-label="Previous year"
            disabled={!canPrev}
            onClick={onPrev}
            className={ARROW}
          >
            ‹
          </button>
          <button
            type="button"
            aria-label="Next year"
            disabled={!canNext}
            onClick={onNext}
            className={ARROW}
          >
            ›
          </button>
        </div>
      </div>
      <div className="flex items-center gap-2">{controls}</div>
    </div>
  );
}

/** Header, horizontal spine, then one year per screen, swiped sideways. */
export function PhoneTimeline({ years, controls }: TimelineLayoutProps) {
  const { shellRef, scrollRef, focus, scrollToIndex, drag } = useTimelineScroll(years, "x");
  const dragScroll = useDragScroll();
  const count = years.length;

  if (count === 0) {
    return (
      <Fragment>
        <div className="mb-3 flex shrink-0 items-center justify-end gap-2">{controls}</div>
        <EmptyTimeline className="flex-1" />
      </Fragment>
    );
  }

  return (
    <div ref={shellRef} className="flex min-h-0 flex-1 flex-col">
      <PhoneTimelineHeader
        year={years[focus]?.year}
        controls={controls}
        canPrev={focus > 0}
        canNext={focus < count - 1}
        onPrev={() => scrollToIndex(focus - 1)}
        onNext={() => scrollToIndex(focus + 1)}
      />

      <div className="mb-5 flex shrink-0 items-center gap-3">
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

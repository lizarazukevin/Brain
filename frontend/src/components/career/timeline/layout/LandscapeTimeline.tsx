import { useTimelineScroll } from "../scroll/useTimelineScroll";
import { SpineLabels, SpineTrack } from "../spine";
import { YearStack } from "../year/YearStack";

import type { TimelineLayoutProps } from "./types";

/** Short landscape screens: labels | spine | year stack | stacked icon controls. */
export function LandscapeTimeline({ years, controls }: TimelineLayoutProps) {
  const { shellRef, scrollRef, focus, scrollToIndex, drag } = useTimelineScroll(years);

  return (
    <div ref={shellRef} className="flex min-h-0 flex-1 gap-2">
      <SpineLabels years={years} focus={focus} onSelect={scrollToIndex} />

      <div className="relative w-10 shrink-0">
        <SpineTrack years={years} focus={focus} drag={drag} scrollToIndex={scrollToIndex} />
      </div>

      <YearStack
        scrollRef={scrollRef}
        years={years}
        onSelect={scrollToIndex}
        className="scroll-pt-2"
      />

      <div className="flex shrink-0 flex-col items-center gap-2">{controls}</div>
    </div>
  );
}

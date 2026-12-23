import { useTimelineScroll } from "../scroll/useTimelineScroll";
import { SpineLabels, SpineTrack } from "../spine";
import { YearStack } from "../year/YearStack";

import type { TimelineBodyProps } from "./types";

/** Controls on top; labels | spine | year stack below. */
export function DesktopTimeline({ years }: TimelineBodyProps) {
  const { shellRef, scrollRef, focus, scrollToIndex, drag } = useTimelineScroll(years);

  return (
    <div ref={shellRef} className="flex min-h-0 min-w-0 flex-1">
      <SpineLabels years={years} focus={focus} onSelect={scrollToIndex} />

      <div className="relative w-12 shrink-0 cursor-pointer">
        <SpineTrack years={years} focus={focus} drag={drag} scrollToIndex={scrollToIndex} />
      </div>

      <YearStack scrollRef={scrollRef} years={years} onSelect={scrollToIndex} />
    </div>
  );
}

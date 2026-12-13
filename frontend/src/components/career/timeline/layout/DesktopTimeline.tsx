import { useTimelineScroll } from "../scroll/useTimelineScroll";
import { SpineLabels, SpineTrack } from "../spine";
import { YearStack } from "../year/YearStack";

import type { TimelineLayoutProps } from "./types";

/** Controls on top; labels | spine | year stack below. */
export function DesktopTimeline({ years, controls }: TimelineLayoutProps) {
  const { shellRef, scrollRef, focus, scrollToIndex, drag } = useTimelineScroll(years);

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="mb-3 flex shrink-0 items-center justify-end gap-2">{controls}</div>

      <div ref={shellRef} className="flex min-h-0 flex-1">
        <SpineLabels years={years} focus={focus} onSelect={scrollToIndex} />

        <div className="relative w-12 shrink-0">
          <SpineTrack years={years} focus={focus} drag={drag} scrollToIndex={scrollToIndex} />
        </div>

        <YearStack scrollRef={scrollRef} years={years} onSelect={scrollToIndex} />
      </div>
    </div>
  );
}

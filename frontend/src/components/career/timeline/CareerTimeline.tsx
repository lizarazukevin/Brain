import { useMediaQuery } from "#/hooks";
import { EmptyState } from "#/layout";

import {
  DesktopTimeline,
  LandscapeTimeline,
  ListTimeline,
  PhoneTimeline,
  TimelineFrame,
} from "./layout";

import type { TimelineViewMode } from "#/preferences/career";
import type { TimelineLayoutProps } from "./layout";

// Keep in step with the `short` variant and the md breakpoint in styles.css.
const SHORT_QUERY = "(max-height: 500px) and (orientation: landscape)";
const DESKTOP_QUERY = "(min-width: 768px)";

type CareerTimelineProps = TimelineLayoutProps & { view: TimelineViewMode };

export function CareerTimeline({ view, ...props }: CareerTimelineProps) {
  const isShort = useMediaQuery(SHORT_QUERY);
  const isDesktop = useMediaQuery(DESKTOP_QUERY, true);
  const isEmpty = props.years.length === 0;
  const isListView = view === "list";

  // Phone view controls share a header row with the year and arrows, not standard with TimelineFrame
  if (!isEmpty && view === "grid" && !isShort && !isDesktop) {
    return <PhoneTimeline {...props} />;
  }

  return (
    <TimelineFrame controls={props.controls}>
      {isEmpty ? (
        <EmptyState className="flex-1" message="No records found for this filter." />
      ) : isListView ? (
        <ListTimeline years={props.years} />
      ) : isShort ? (
        <LandscapeTimeline years={props.years} />
      ) : (
        <DesktopTimeline years={props.years} />
      )}
    </TimelineFrame>
  );
}

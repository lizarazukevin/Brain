import { useMediaQuery } from "#/hooks";

import { DesktopTimeline, LandscapeTimeline, PhoneTimeline } from "./layout";

import type { TimelineLayoutProps } from "./layout";

// Keep in step with the `short` variant and the md breakpoint in styles.css.
const SHORT_QUERY = "(max-height: 500px) and (orientation: landscape)";
const DESKTOP_QUERY = "(min-width: 768px)";

export function CareerTimeline(props: TimelineLayoutProps) {
  const isShort = useMediaQuery(SHORT_QUERY);
  const isDesktop = useMediaQuery(DESKTOP_QUERY, true);

  if (isShort) return <LandscapeTimeline {...props} />;
  return isDesktop ? <DesktopTimeline {...props} /> : <PhoneTimeline {...props} />;
}

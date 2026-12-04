import type { ReactNode } from "react";
import { useMediaQuery } from "#/hooks";
import { DesktopTimeline } from "./DesktopTimeline";
import { LandscapeTimeline } from "./landscape/LandscapeTimeline";
import { PhoneTimeline } from "./phone/PhoneTimeline";
import type { YearGroup } from "../timeline-data/timeline";

type CareerTimelineProps = {
  years: YearGroup[];
  controls: ReactNode;
};

export function CareerTimeline({ years, controls }: CareerTimelineProps) {
  const short = useMediaQuery("(max-height: 500px) and (orientation: landscape)");
  const desktop = useMediaQuery("(min-width: 768px)", true);

  if (short) return <LandscapeTimeline years={years} controls={controls} />;
  return desktop ? (
    <DesktopTimeline years={years} controls={controls} />
  ) : (
    <PhoneTimeline years={years} controls={controls} />
  );
}

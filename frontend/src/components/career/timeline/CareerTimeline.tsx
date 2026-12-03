import type { ReactNode } from "react";
import { useMediaQuery } from "#/hooks";
import { DesktopTimeline } from "./DesktopTimeline";
import { PhoneTimeline } from "./phone/PhoneTimeline";
import type { YearGroup } from "../timeline-data/timeline";

type CareerTimelineProps = { years: YearGroup[]; controls: ReactNode };

export function CareerTimeline({ years, controls }: CareerTimelineProps) {
  const desktop = useMediaQuery("(min-width: 768px)");
  return desktop ? (
    <DesktopTimeline years={years} controls={controls} />
  ) : (
    <PhoneTimeline years={years} controls={controls} />
  );
}

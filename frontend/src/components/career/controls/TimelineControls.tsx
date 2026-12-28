import { SortToggle } from "#/layout";

import { TimelineFilter } from "./TimelineFilter";
import { TimelineViewToggle } from "./TimelineViewToggle";

import type { TimelineViewMode } from "#/preferences/career";
import type { TimelineFilterOption } from "../data/types";

type TimelineControlsProps = {
  filter: TimelineFilterOption;
  counts: Record<TimelineFilterOption, number>;
  onFilterChange: (filter: TimelineFilterOption) => void;
  newestFirst: boolean;
  onSortToggle: () => void;
  view: TimelineViewMode;
  onViewChange: (view: TimelineViewMode) => void;
};

export function TimelineControls(props: TimelineControlsProps) {
  return (
    <div className="flex gap-2 short:flex-col">
      <TimelineViewToggle view={props.view} onChange={props.onViewChange} />
      <SortToggle newestFirst={props.newestFirst} onToggle={props.onSortToggle} />
      <TimelineFilter active={props.filter} counts={props.counts} onChange={props.onFilterChange} />
    </div>
  );
}

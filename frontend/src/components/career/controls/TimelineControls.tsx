import { FilterMenu } from "./FilterMenu";
import { SortToggle } from "./SortToggle";
import { TimelineViewToggle } from "./TimelineViewToggle";

import type { TimelineViewMode } from "#/preferences/career";
import type { TimelineFilter } from "../data/types";

type TimelineControlsProps = {
  filter: TimelineFilter;
  counts: Record<TimelineFilter, number>;
  onFilterChange: (filter: TimelineFilter) => void;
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
      <FilterMenu active={props.filter} counts={props.counts} onChange={props.onFilterChange} />
    </div>
  );
}

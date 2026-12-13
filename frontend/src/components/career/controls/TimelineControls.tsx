import { FilterMenu } from "./FilterMenu";
import { SortToggle } from "./SortToggle";

import type { TimelineFilter } from "../data/types.ts";

type TimelineControlsProps = {
  filter: TimelineFilter;
  counts: Record<TimelineFilter, number>;
  onFilterChange: (filter: TimelineFilter) => void;
  newestFirst: boolean;
  onSortToggle: () => void;
};

export function TimelineControls(props: TimelineControlsProps) {
  return (
    <div className="flex gap-2 short:flex-col">
      <SortToggle newestFirst={props.newestFirst} onToggle={props.onSortToggle} />
      <FilterMenu active={props.filter} counts={props.counts} onChange={props.onFilterChange} />
    </div>
  );
}

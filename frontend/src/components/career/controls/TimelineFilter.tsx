import { FilterMenu } from "#/layout/controls/FilterMenu";

import type { TimelineFilterOption } from "../data/types";

const FILTERS: TimelineFilterOption[] = ["all", "experience", "project", "education"];

type TimelineFilterProps = {
  active: TimelineFilterOption;
  counts: Record<TimelineFilterOption, number>;
  onChange: (filter: TimelineFilterOption) => void;
};

export function TimelineFilter(props: TimelineFilterProps) {
  return <FilterMenu options={FILTERS} {...props} />;
}

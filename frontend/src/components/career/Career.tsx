import { useMemo } from "react";

import { PageHeader, StatsLayout } from "#/layout";
import { usePreference } from "#/preferences";
import { CAREER_PREF_COOKIES } from "#/preferences/career";

import { TimelineControls } from "./controls";
import { timelineStats } from "./data/stats";
import { useTimelineItems } from "./data/useTimelineItems";
import { countByType, selectYears } from "./data/yearGroup";
import { CareerTimeline } from "./timeline";

import type { TimelineFilterOption } from "#/components/career/data/types";
import type { TimelineViewMode, SortOrder } from "#/preferences/career";

type CareerProps = {
  initialViewMode: TimelineViewMode;
  initialFilter: TimelineFilterOption;
  initialSortOrder: SortOrder;
};

export function Career({ initialViewMode, initialFilter, initialSortOrder }: CareerProps) {
  const items = useTimelineItems();
  const [viewMode, setViewMode] = usePreference(CAREER_PREF_COOKIES.view, initialViewMode);
  const [filter, setFilter] = usePreference(CAREER_PREF_COOKIES.filter, initialFilter);
  const [sortOrder, setSortOrder] = usePreference(CAREER_PREF_COOKIES.sort, initialSortOrder);
  const newestFirst = sortOrder === "newest";

  const stats = useMemo(() => timelineStats(items), [items]);
  const counts = useMemo(() => countByType(items), [items]);
  const years = useMemo(
    () => selectYears(items, filter, newestFirst),
    [items, filter, newestFirst],
  );

  const controls = (
    <TimelineControls
      counts={counts}
      filter={filter}
      onFilterChange={setFilter}
      newestFirst={newestFirst}
      onSortToggle={() => setSortOrder(newestFirst ? "oldest" : "newest")}
      view={viewMode}
      onViewChange={setViewMode}
    />
  );

  return (
    <div className="flex min-h-0 flex-1 flex-col font-mono">
      <PageHeader
        eyebrow="SYSTEM.SERVICE.LOG"
        title="Career Timeline"
        aside={<StatsLayout stats={stats} />}
      />

      <CareerTimeline
        key={`${filter}-${sortOrder}`}
        view={viewMode}
        years={years}
        controls={controls}
      />
    </div>
  );
}

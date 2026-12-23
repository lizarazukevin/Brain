import { useMemo, useState } from "react";

import { PageHeader, StatsLayout } from "#/layout";
import { usePreference } from "#/preferences";
import { PREF_COOKIES } from "#/preferences/career";

import { TimelineControls } from "./controls";
import { timelineStats } from "./data/stats";
import { useTimelineItems } from "./data/useTimelineItems";
import { countByType, selectYears } from "./data/yearGroup";
import { CareerTimeline } from "./timeline";

import type { TimelineViewMode } from "#/preferences/career";
import type { TimelineFilter } from "./data/types";

export function Career({ initialView }: { initialView: TimelineViewMode }) {
  const items = useTimelineItems();
  const [filter, setFilter] = useState<TimelineFilter>("all");
  const [newestFirst, setNewestFirst] = useState(true);
  const [view, setView] = usePreference(PREF_COOKIES.view, initialView);

  const stats = useMemo(() => timelineStats(items), [items]);
  const counts = useMemo(() => countByType(items), [items]);
  const years = useMemo(
    () => selectYears(items, filter, newestFirst),
    [items, filter, newestFirst],
  );

  const controls = (
    <TimelineControls
      filter={filter}
      counts={counts}
      onFilterChange={setFilter}
      newestFirst={newestFirst}
      onSortToggle={() => setNewestFirst((v) => !v)}
      view={view}
      onViewChange={setView}
    />
  );

  return (
    <div className="flex min-h-0 flex-1 flex-col font-mono">
      <PageHeader
        eyebrow="SYSTEM.LOG"
        title="Career Timeline"
        aside={<StatsLayout stats={stats} />}
      />

      <CareerTimeline
        key={`${filter}-${newestFirst}`}
        view={view}
        years={years}
        controls={controls}
      />
    </div>
  );
}

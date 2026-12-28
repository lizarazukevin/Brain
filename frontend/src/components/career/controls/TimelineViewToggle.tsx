import { LayoutGrid, List } from "lucide-react";

import { CONTROL_BUTTON } from "#/layout/controls/controlButton";

import type { TimelineViewMode } from "#/preferences/career";
import type { LucideIcon } from "lucide-react";

type ViewToggleProps = {
  view: TimelineViewMode;
  onChange: (view: TimelineViewMode) => void;
};

const VIEW_ICONS: Record<TimelineViewMode, LucideIcon> = {
  list: LayoutGrid,
  grid: List,
};

export function TimelineViewToggle({ view, onChange }: ViewToggleProps) {
  const Icon = VIEW_ICONS[view];
  const next: TimelineViewMode = view === "list" ? "grid" : "list";

  return (
    <button
      type="button"
      onClick={() => onChange(next)}
      aria-label={`Switch to ${next} view`}
      className={`${CONTROL_BUTTON} text-xs`}
    >
      <Icon aria-hidden className="size-4" />
      <span className="hidden sm:inline short:hidden">{next}</span>
    </button>
  );
}

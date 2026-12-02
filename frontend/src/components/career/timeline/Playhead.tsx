import type { RefObject } from "react";
import type { YearGroup } from "../timeline-data/timeline";
import type { TimelineDrag } from "./useTimelineScroll";

type PlayheadProps = {
  years: YearGroup[];
  focus: number;
  /** The spine track; its height maps linearly onto the year positions. */
  trackRef: RefObject<HTMLDivElement | null>;
  drag: TimelineDrag;
  scrollToIndex: (index: number) => void;
};

/** The black hole as a draggable, keyboard-operable vertical slider over the years. */
export function Playhead({ years, focus, trackRef, drag, scrollToIndex }: PlayheadProps) {
  const n = years.length;
  if (n <= 1) return null;

  const moveTo = (clientY: number) => {
    const rect = trackRef.current?.getBoundingClientRect();
    if (!rect) return;
    const p = ((clientY - rect.top) / rect.height) * (n - 1);
    drag.move(Math.min(n - 1, Math.max(0, p)));
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    const targets: Record<string, number> = {
      ArrowUp: focus - 1,
      ArrowDown: focus + 1,
      Home: 0,
      End: n - 1,
    };
    const target = targets[e.key];
    if (target === undefined) return;
    e.preventDefault();
    scrollToIndex(Math.min(n - 1, Math.max(0, target)));
  };

  return (
    <span
      role="slider"
      tabIndex={0}
      aria-label="Career year"
      aria-orientation="vertical"
      aria-valuemin={0}
      aria-valuemax={n - 1}
      aria-valuenow={focus}
      aria-valuetext={String(years[focus]?.year)}
      className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 cursor-grab touch-none rounded-full active:cursor-grabbing focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-space-dark focus-visible:outline-none"
      style={{ top: "calc(var(--progress, 0) * 100%)" }}
      onPointerDown={(e) => {
        if (e.button !== 0) return;
        e.currentTarget.setPointerCapture(e.pointerId);
        drag.start();
        moveTo(e.clientY);
      }}
      onPointerMove={(e) => {
        if (e.currentTarget.hasPointerCapture(e.pointerId)) moveTo(e.clientY);
      }}
      // Fires on pointer up and on cancel, so there is one release path.
      onLostPointerCapture={drag.end}
      onKeyDown={onKeyDown}
    >
      <span className="black-hole block" />
    </span>
  );
}

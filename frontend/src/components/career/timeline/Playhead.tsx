import type { RefObject } from "react";
import type { YearGroup } from "../timeline-data/timeline";
import type { Axis, TimelineDrag } from "./useTimelineScroll";

type PlayheadProps = {
  axis: Axis;
  years: YearGroup[];
  focus: number;
  /** The spine track; its length maps linearly onto the year positions. */
  trackRef: RefObject<HTMLDivElement | null>;
  drag: TimelineDrag;
  scrollToIndex: (index: number) => void;
};

const POSITION = "calc(var(--progress, 0) * 100%)";

/** The black hole as a draggable, keyboard-operable slider over the years. */
export function Playhead({ axis, years, focus, trackRef, drag, scrollToIndex }: PlayheadProps) {
  const n = years.length;
  if (n <= 1) return null;
  const vertical = axis === "y";

  const moveTo = (clientX: number, clientY: number) => {
    const rect = trackRef.current?.getBoundingClientRect();
    if (!rect) return;
    const p = vertical
      ? ((clientY - rect.top) / rect.height) * (n - 1)
      : ((clientX - rect.left) / rect.width) * (n - 1);
    drag.move(Math.min(n - 1, Math.max(0, p)));
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    const targets: Record<string, number> = {
      ArrowUp: focus - 1,
      ArrowLeft: focus - 1,
      ArrowDown: focus + 1,
      ArrowRight: focus + 1,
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
      aria-orientation={vertical ? "vertical" : "horizontal"}
      aria-valuemin={0}
      aria-valuemax={n - 1}
      aria-valuenow={focus}
      aria-valuetext={String(years[focus]?.year)}
      className={`absolute top-1/2 left-1/2 -translate-1/2 cursor-grab touch-none rounded-full active:cursor-grabbing focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none ${
        vertical
          ? "focus-visible:ring-offset-2 focus-visible:ring-offset-space-dark"
          : "scale-80 before:absolute before:-inset-4"
      }`}
      style={vertical ? { top: POSITION } : { left: POSITION }}
      onPointerDown={(e) => {
        if (e.button !== 0) return;
        e.currentTarget.setPointerCapture(e.pointerId);
        drag.start();
        moveTo(e.clientX, e.clientY);
      }}
      onPointerMove={(e) => {
        if (e.currentTarget.hasPointerCapture(e.pointerId)) moveTo(e.clientX, e.clientY);
      }}
      onLostPointerCapture={drag.end}
      onKeyDown={onKeyDown}
    >
      <span className="black-hole block" />
    </span>
  );
}

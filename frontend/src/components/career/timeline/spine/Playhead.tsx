import { clamp } from "../scroll/scrollMath";
import { positionOnTrack } from "./spineMath";

import type { YearGroup } from "../../data/yearGroup";
import type { Axis, TimelineDrag } from "../scroll/useTimelineScroll";
import type { KeyboardEvent, RefObject } from "react";

type PlayheadProps = {
  axis: Axis;
  years: YearGroup[];
  focus: number;
  trackRef: RefObject<HTMLDivElement | null>;
  drag: TimelineDrag;
  scrollToIndex: (index: number) => void;
};

const POSITION = "calc(var(--progress, 0) * 100%)";

/** The black hole as a draggable, keyboard-operable slider over the years. */
export function Playhead({ axis, years, focus, trackRef, drag, scrollToIndex }: PlayheadProps) {
  const count = years.length;
  if (count <= 1) return null;
  const vertical = axis === "y";

  const moveTo = (clientX: number, clientY: number) => {
    const rect = trackRef.current?.getBoundingClientRect();
    if (!rect) return;
    drag.move(
      vertical
        ? positionOnTrack(clientY - rect.top, rect.height, count)
        : positionOnTrack(clientX - rect.left, rect.width, count),
    );
  };

  const onKeyDown = (e: KeyboardEvent) => {
    const targets: Record<string, number> = {
      ArrowUp: focus - 1,
      ArrowLeft: focus - 1,
      ArrowDown: focus + 1,
      ArrowRight: focus + 1,
      Home: 0,
      End: count - 1,
    };
    const target = targets[e.key];
    if (target === undefined) return;
    e.preventDefault();
    scrollToIndex(clamp(target, 0, count - 1));
  };

  return (
    <span
      role="slider"
      tabIndex={0}
      aria-label="Career year"
      aria-orientation={vertical ? "vertical" : "horizontal"}
      aria-valuemin={0}
      aria-valuemax={count - 1}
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

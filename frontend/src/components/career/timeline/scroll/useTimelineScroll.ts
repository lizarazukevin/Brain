import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { scrollOf, scrollToOffset, sectionsOf, setScroll, snapPointsOf } from "./scrollDom";
import { falloffAt, positionAt, progressOf, scrollAt } from "./scrollMath";

import type { YearGroup } from "#/components/career/data/yearGroup.ts";
import type { Axis } from "./scrollDom.ts";

export type { Axis };

export type TimelineDrag = {
  start: () => void;
  move: (position: number) => void;
  end: () => void;
};

/**
 * Keeps the scroller and the spine on the same year. Writes `--progress` on the
 * shell; React state is only the focused index. `axis` is "y" for the desktop
 * list and "x" for the phone strip (sections carry `data-year-index` either way).
 * "y" also writes the `--t` / `data-out` focus falloff.
 * The playhead drives scroll through `drag`; while it does, `--progress` follows
 * the pointer instead of the scroll event.
 */
export function useTimelineScroll(years: YearGroup[], axis: Axis = "y") {
  // Re-attach observers only when the set or order of years changes.
  const layoutKey = years.map((g) => g.year).join(",");
  const shellRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);
  const scheduleRef = useRef<() => void>(() => {});
  const [focus, setFocus] = useState(0);

  const setProgress = useCallback((progress: number) => {
    shellRef.current?.style.setProperty("--progress", String(progress));
  }, []);

  const scrollToIndex = useCallback(
    (index: number) => {
      const root = scrollRef.current;
      if (!root) return;
      const offset = snapPointsOf(root, axis)[index];
      if (offset === undefined) return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      scrollToOffset(root, axis, offset, reduce ? "auto" : "smooth");
    },
    [axis],
  );

  const drag = useMemo<TimelineDrag>(() => {
    let lastIndex = -1;
    return {
      start() {
        draggingRef.current = true;
        lastIndex = -1;
        // Native snapping would fight direct scroll writes (see `[data-dragging]` in styles.css).
        scrollRef.current?.setAttribute("data-dragging", "");
      },
      move(position) {
        const root = scrollRef.current;
        if (!root) return;
        const points = snapPointsOf(root, axis);
        setScroll(root, axis, scrollAt(points, position));
        setProgress(progressOf(position, points.length));

        const nearest = Math.round(position);
        if (nearest !== lastIndex) {
          lastIndex = nearest;
          navigator.vibrate?.(5);
        }
      },
      end() {
        const root = scrollRef.current;
        draggingRef.current = false;
        if (!root) return;
        root.removeAttribute("data-dragging");
        scheduleRef.current(); // hand --progress back to the scroll position
        const position = positionAt(snapPointsOf(root, axis), scrollOf(root, axis));
        scrollToIndex(Math.round(position));
      },
    };
  }, [axis, scrollToIndex, setProgress]);

  useEffect(() => {
    const root = scrollRef.current;
    if (!root) return;

    let raf = 0;

    const measure = () => {
      raf = 0;
      const sections = sectionsOf(root);
      if (sections.length === 0) return;

      // Read everything, then write.
      const points = snapPointsOf(root, axis, sections);
      const position = positionAt(points, scrollOf(root, axis));
      const nearest = Math.round(position);

      if (axis === "y") {
        sections.forEach((el, i) => {
          el.style.setProperty("--t", falloffAt(i - position).toFixed(3));
          el.toggleAttribute("data-out", i !== nearest);
        });
      }

      if (!draggingRef.current && sections.length > 1) {
        setProgress(progressOf(position, sections.length));
      }

      setFocus(nearest);
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    scheduleRef.current = schedule;

    root.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    const observer = new ResizeObserver(schedule);
    observer.observe(root);
    sectionsOf(root).forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
      root.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(raf);
    };
  }, [layoutKey, axis, setProgress]);

  return { shellRef, scrollRef, focus, scrollToIndex, drag };
}

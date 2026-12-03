import { useCallback, useEffect, useMemo, useRef, useState } from "react";

export type Axis = "x" | "y";

/** Gap kept before a snapped section: matches `scroll-pt-2` vertically, flush sideways. */
const PAD = { y: 8, x: 0 } as const;
/** Scroll distance from a row's snap position over which it fades fully out (desktop). */
const FADE_PX = 240;

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));
const smoothstep = (x: number) => x * x * (3 - 2 * x);

const sectionsOf = (root: HTMLElement) =>
  Array.from(root.querySelectorAll<HTMLElement>("[data-year-index]"));

const maxOf = (root: HTMLElement, axis: Axis) =>
  Math.max(
    0,
    axis === "y" ? root.scrollHeight - root.clientHeight : root.scrollWidth - root.clientWidth,
  );
const scrollOf = (root: HTMLElement, axis: Axis) =>
  axis === "y" ? root.scrollTop : root.scrollLeft;
const offsetOf = (el: HTMLElement, axis: Axis) => (axis === "y" ? el.offsetTop : el.offsetLeft);

/** Snap position of each year along the axis, one read per section. */
const topsOf = (root: HTMLElement, axis: Axis, list = sectionsOf(root)) => {
  const max = maxOf(root, axis);
  return list.map((el) => clamp(offsetOf(el, axis) - PAD[axis], 0, max));
};

/** Scroll position -> fractional year position in [0, n - 1]. */
function positionAt(tops: number[], scroll: number): number {
  const last = tops.length - 1;
  if (last < 1 || scroll <= tops[0]) return 0;
  if (scroll >= tops[last]) return last;
  let i = 0;
  while (tops[i + 1] < scroll) i++;
  const span = tops[i + 1] - tops[i];
  return i + (span === 0 ? 0 : (scroll - tops[i]) / span);
}

/** Fractional year position -> scroll position. Inverse of `positionAt`. */
function scrollAt(tops: number[], p: number): number {
  if (tops.length < 2) return tops[0] ?? 0;
  const i = Math.min(Math.floor(p), tops.length - 2);
  return tops[i] + (tops[i + 1] - tops[i]) * (p - i);
}

export type TimelineDrag = {
  start: () => void;
  move: (p: number) => void;
  end: () => void;
};

/**
 * Writes `--progress` on the shell from the scroll position; React state is only
 * the focused index. `axis` is "y" for the desktop list and "x" for the phone
 * strip of year panels (sections carry `data-year-index` either way).
 * Desktop only: `--t` / `data-out` focus falloff and the `--tail` padding.
 * The playhead drives scroll through `drag`; while it does, `--progress` follows
 * the pointer instead of the scroll event.
 */
export function useTimelineScroll(layoutKey: string, axis: Axis = "y") {
  const shellRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);
  const scheduleRef = useRef<() => void>(() => {});
  const [focus, setFocus] = useState(0);

  const scrollToIndex = useCallback(
    (index: number) => {
      const root = scrollRef.current;
      if (!root) return;
      const pos = topsOf(root, axis)[index];
      if (pos === undefined) return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const behavior = reduce ? "auto" : "smooth";
      if (axis === "y") root.scrollTo({ top: pos, behavior });
      else root.scrollTo({ left: pos, behavior });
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
      move(p) {
        const root = scrollRef.current;
        if (!root) return;
        const tops = topsOf(root, axis);
        const pos = scrollAt(tops, p);
        if (axis === "y") root.scrollTop = pos;
        else root.scrollLeft = pos;
        const fraction = tops.length > 1 ? p / (tops.length - 1) : 0;
        shellRef.current?.style.setProperty("--progress", String(fraction));

        const rounded = Math.round(p);
        if (rounded !== lastIndex) {
          lastIndex = rounded;
          navigator.vibrate?.(5);
        }
      },
      end() {
        const root = scrollRef.current;
        draggingRef.current = false;
        if (!root) return;
        root.removeAttribute("data-dragging");
        scheduleRef.current(); // hand --progress back to the scroll position
        scrollToIndex(Math.round(positionAt(topsOf(root, axis), scrollOf(root, axis))));
      },
    };
  }, [axis, scrollToIndex]);

  useEffect(() => {
    const root = scrollRef.current;
    if (!root) return;

    let raf = 0;

    const measure = () => {
      raf = 0;
      const list = sectionsOf(root);
      const last = list[list.length - 1];
      if (!last) return;

      if (axis === "y") {
        // Tail padding lets the final year reach the snap position. Write it
        // first (only when it changes) so the reads below see the final layout.
        const tail = `${Math.max(0, root.clientHeight - last.offsetHeight - PAD.y * 2)}px`;
        if (root.style.getPropertyValue("--tail") !== tail) {
          root.style.setProperty("--tail", tail);
        }
      }

      // Read everything, then write.
      const tops = topsOf(root, axis, list);
      const pos = scrollOf(root, axis);

      let nearest = 0;
      let nearestDist = Infinity;
      const ts = tops.map((t, i) => {
        const dist = Math.abs(t - pos);
        if (dist < nearestDist) {
          nearestDist = dist;
          nearest = i;
        }
        return smoothstep(clamp(dist / FADE_PX, 0, 1));
      });

      if (axis === "y") {
        list.forEach((el, i) => {
          el.style.setProperty("--t", ts[i].toFixed(3));
          el.toggleAttribute("data-out", ts[i] >= 0.5);
        });
      }

      if (!draggingRef.current && list.length > 1) {
        const fraction = positionAt(tops, pos) / (list.length - 1);
        shellRef.current?.style.setProperty("--progress", String(fraction));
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
  }, [layoutKey, axis]);

  return { shellRef, scrollRef, focus, scrollToIndex, drag };
}

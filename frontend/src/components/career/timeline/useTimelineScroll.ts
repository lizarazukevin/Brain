import { useCallback, useEffect, useMemo, useRef, useState } from "react";

/** Gap kept above the snapped row (matches the scroller's `scroll-pt-2`). */
const PAD = 8;
/** Scroll distance from a row's snap position over which it fades fully out. */
const FADE_PX = 240;

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));
const smoothstep = (x: number) => x * x * (3 - 2 * x);

const sectionsOf = (root: HTMLElement) =>
  Array.from(root.querySelectorAll<HTMLElement>("[data-year-index]"));

/** Snap position (scrollTop) of each year, one read per section. */
const topsOf = (root: HTMLElement, list = sectionsOf(root)) => {
  const max = Math.max(0, root.scrollHeight - root.clientHeight);
  return list.map((el) => clamp(el.offsetTop - PAD, 0, max));
};

/** scrollTop -> fractional year position in [0, n - 1]. */
function positionAt(tops: number[], scrollTop: number): number {
  const last = tops.length - 1;
  if (last < 1 || scrollTop <= tops[0]) return 0;
  if (scrollTop >= tops[last]) return last;
  let i = 0;
  while (tops[i + 1] < scrollTop) i++;
  const span = tops[i + 1] - tops[i];
  return i + (span === 0 ? 0 : (scrollTop - tops[i]) / span);
}

/** Fractional year position -> scrollTop. Inverse of `positionAt`. */
function scrollTopAt(tops: number[], p: number): number {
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
 * Writes `--t` / `data-out` on every year section and `--progress` on the shell
 * from the scroll position. React state is only the focused index.
 * The playhead drives scroll through `drag`; while it does, `--progress` follows
 * the pointer instead of the scroll event.
 */
export function useTimelineScroll(layoutKey: string) {
  const shellRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);
  const scheduleRef = useRef<() => void>(() => {});
  const [focus, setFocus] = useState(0);

  const scrollToIndex = useCallback((index: number) => {
    const root = scrollRef.current;
    const top = root && topsOf(root)[index];
    if (!root || top === undefined) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    root.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
  }, []);

  const drag = useMemo<TimelineDrag>(() => {
    let lastIndex = -1;
    return {
      start() {
        draggingRef.current = true;
        lastIndex = -1;
        // Native snapping would fight direct scrollTop writes.
        scrollRef.current?.setAttribute("data-dragging", "");
      },
      move(p) {
        const root = scrollRef.current;
        if (!root) return;
        const tops = topsOf(root);
        root.scrollTop = scrollTopAt(tops, p);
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
        scrollToIndex(Math.round(positionAt(topsOf(root), root.scrollTop)));
      },
    };
  }, [scrollToIndex]);

  useEffect(() => {
    const root = scrollRef.current;
    if (!root) return;

    let raf = 0;

    const measure = () => {
      raf = 0;
      const list = sectionsOf(root);
      const last = list[list.length - 1];
      if (!last) return;

      // Tail padding lets the final year reach the snap position. Write it
      // first (only when it changes) so the reads below see the final layout.
      const tail = `${Math.max(0, root.clientHeight - last.offsetHeight - PAD * 2)}px`;
      if (root.style.getPropertyValue("--tail") !== tail) {
        root.style.setProperty("--tail", tail);
      }

      // Read everything, then write.
      const tops = topsOf(root, list);
      const top = root.scrollTop;

      let nearest = 0;
      let nearestDist = Infinity;
      const ts = tops.map((t, i) => {
        const dist = Math.abs(t - top);
        if (dist < nearestDist) {
          nearestDist = dist;
          nearest = i;
        }
        return smoothstep(clamp(dist / FADE_PX, 0, 1));
      });

      list.forEach((el, i) => {
        el.style.setProperty("--t", ts[i].toFixed(3));
        el.toggleAttribute("data-out", ts[i] >= 0.5);
      });

      if (!draggingRef.current && list.length > 1) {
        const fraction = positionAt(tops, top) / (list.length - 1);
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
  }, [layoutKey]);

  return { shellRef, scrollRef, focus, scrollToIndex, drag };
}

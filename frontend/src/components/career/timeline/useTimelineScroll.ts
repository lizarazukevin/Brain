import { useCallback, useEffect, useRef, useState } from "react";

/** Gap kept above the snapped row (matches the list's `py-2`). */
const PAD = 8;
/** How long scrolling must pause before the nearest year eases into place. */
const SETTLE_MS = 160;

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

/**
 * The focused year sits at the snap position (PAD above the top); it gets
 * `--t: 0` and no `data-out`, while every other year gets `--t: 1` and
 * `data-out`. Only the focused index is React state.
 */
export function useTimelineScroll(layoutKey: string) {
  const shellRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [focus, setFocus] = useState<number>(0);

  const targetTop = useCallback((index: number) => {
    const root = scrollRef.current;
    const el = root?.querySelectorAll<HTMLElement>("[data-year-index]")[index];
    if (!root || !el) return 0;
    const max = Math.max(0, root.scrollHeight - root.clientHeight);
    return clamp(el.offsetTop - PAD, 0, max);
  }, []);

  const scrollToIndex = useCallback(
    (index: number) => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      scrollRef.current?.scrollTo({
        top: targetTop(index),
        behavior: reduce ? "auto" : "smooth",
      });
    },
    [targetTop],
  );

  useEffect(() => {
    const root = scrollRef.current;
    if (!root) return;

    let raf = 0;
    let settleTimer = 0;

    const sections = () => Array.from(root.querySelectorAll<HTMLElement>("[data-year-index]"));

    const updateTail = () => {
      const list = sections();
      const last = list[list.length - 1];
      if (!last) return;
      root.style.setProperty(
        "--tail",
        `${Math.max(0, root.clientHeight - last.offsetHeight - PAD * 2)}px`,
      );
    };

    const measure = () => {
      raf = 0;
      updateTail();
      const list = sections();
      if (list.length === 0) return;

      const top = root.scrollTop;

      const targets = list.map((_el, i) => targetTop(i));

      let nearest = 0;
      let nearestDist = Infinity;
      targets.forEach((t, i) => {
        const dist = Math.abs(t - top);
        if (dist < nearestDist) {
          nearestDist = dist;
          nearest = i;
        }
      });

      list.forEach((el, i) => {
        if (i === nearest) {
          el.style.setProperty("--t", "0");
          el.removeAttribute("data-out");
        } else {
          el.style.setProperty("--t", "1");
          el.setAttribute("data-out", "");
        }
      });

      setFocus((prev) => (prev === nearest ? prev : nearest));
    };

    const settle = () => {
      const list = sections();
      let nearest = 0;
      let best = Infinity;
      list.forEach((_el, i) => {
        const d = Math.abs(targetTop(i) - root.scrollTop);
        if (d < best) {
          best = d;
          nearest = i;
        }
      });
      if (list.length > 0 && Math.abs(targetTop(nearest) - root.scrollTop) > 2) {
        scrollToIndex(nearest);
      }
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    const onScroll = () => {
      schedule();
      window.clearTimeout(settleTimer);
      settleTimer = window.setTimeout(settle, SETTLE_MS);
    };

    root.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", schedule);
    const observer = new ResizeObserver(schedule);
    observer.observe(root);
    sections().forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
      root.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(raf);
      window.clearTimeout(settleTimer);
    };
  }, [layoutKey, targetTop, scrollToIndex]);

  return { shellRef, scrollRef, focus, scrollToIndex };
}

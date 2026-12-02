import { useCallback, useEffect, useRef, useState } from "react";

/** Gap kept above the snapped row (matches the list's `py-2` and `scroll-mt-2`). */
const PAD = 8;
/** Scroll distance from a row's snap position over which it fades fully out. */
const FADE_PX = 240;

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));
const smoothstep = (x: number) => x * x * (3 - 2 * x);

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
    const sections = () => Array.from(root.querySelectorAll<HTMLElement>("[data-year-index]"));

    const measure = () => {
      raf = 0;
      const list = sections();
      const last = list[list.length - 1];
      if (!last) return;

      root.style.setProperty(
        "--tail",
        `${Math.max(0, root.clientHeight - last.offsetHeight - PAD * 2)}px`,
      );

      const top = root.scrollTop;
      const max = Math.max(0, root.scrollHeight - root.clientHeight);

      let nearest = 0;
      let nearestDist = Infinity;
      const ts = list.map((el, i) => {
        const dist = Math.abs(clamp(el.offsetTop - PAD, 0, max) - top);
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

      setFocus((prev) => (prev === nearest ? prev : nearest));
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };

    root.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    const observer = new ResizeObserver(schedule);
    observer.observe(root);
    sections().forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
      root.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(raf);
    };
  }, [layoutKey]);

  return { shellRef, scrollRef, focus, scrollToIndex };
}

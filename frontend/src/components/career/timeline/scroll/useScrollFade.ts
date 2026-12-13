/** Fades that hint at hidden content: `.fade-x` for sideways scrollers, `.fade-y` for vertical. */
import { useEffect, useState, type RefObject } from "react";

/** Max height of the top/bottom fade. */
const FADE_Y_PX = 40;

/** Runs `update` now, on scroll, and when the viewport or content resizes. Returns cleanup. */
function watchScroll(el: HTMLElement, update: () => void) {
  update();
  el.addEventListener("scroll", update, { passive: true });
  const resize = new ResizeObserver(update);
  resize.observe(el);
  if (el.firstElementChild) resize.observe(el.firstElementChild);

  return () => {
    el.removeEventListener("scroll", update);
    resize.disconnect();
  };
}

/** Whether content is hidden before (start) and after (end) a sideways scroller. */
export function useFadeX(ref: RefObject<HTMLElement | null>) {
  const [edges, setEdges] = useState({ start: false, end: false });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    return watchScroll(el, () => {
      const start = el.scrollLeft > 1;
      const end = el.scrollLeft < el.scrollWidth - el.clientWidth - 1;
      setEdges((prev) => (prev.start === start && prev.end === end ? prev : { start, end }));
    });
  }, [ref]);

  return edges;
}

/**
 * Sizes `--fade-top` / `--fade-bottom` to the content hidden above and below.
 * Writes straight to the element, so scrolling never re-renders.
 */
export function useFadeY(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    return watchScroll(el, () => {
      const below = el.scrollHeight - el.clientHeight - el.scrollTop;
      el.style.setProperty("--fade-top", `${Math.min(el.scrollTop, FADE_Y_PX)}px`);
      el.style.setProperty("--fade-bottom", `${Math.max(0, Math.min(below, FADE_Y_PX))}px`);
    });
  }, [ref]);
}

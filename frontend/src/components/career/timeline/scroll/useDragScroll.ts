import { useRef } from "react";

import type { PointerEvent } from "react";

/** Pointer travel before a press becomes a drag, so plain clicks still reach cards. */
const THRESHOLD_PX = 4;

/**
 * Mouse click-and-drag horizontal scrolling. Spread the result on a scroller.
 * Touch and trackpads already scroll natively, so they're ignored. Snapping is
 * off while the button is held via `active:snap-none` on the scroller.
 */
export function useDragScroll() {
  const s = useRef({ x: 0, left: 0, down: false });

  return {
    onPointerDown(e: PointerEvent<HTMLElement>) {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      s.current = { x: e.clientX, left: e.currentTarget.scrollLeft, down: true };
    },
    onPointerMove(e: PointerEvent<HTMLElement>) {
      const el = e.currentTarget;
      const d = s.current;
      if (!d.down || e.buttons === 0) {
        d.down = false;
        return;
      }
      const dx = e.clientX - d.x;
      if (!el.hasPointerCapture(e.pointerId)) {
        if (Math.abs(dx) < THRESHOLD_PX) return;
        el.setPointerCapture(e.pointerId);
      }
      el.scrollLeft = d.left - dx;
    },
    onPointerUp() {
      s.current.down = false;
    },
  };
}

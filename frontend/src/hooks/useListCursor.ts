import { useEffect, useRef, useState } from "react";

const STEPS: Partial<Record<string, number>> = { ArrowDown: 1, j: 1, ArrowUp: -1, k: -1 };

/** Tracks the highlighted row and moves it with the arrow keys or j/k. */
export function useListCursor(length: number, enabled = true) {
  const [cursor, setCursor] = useState(0);
  const rows = useRef<(HTMLAnchorElement | null)[]>([]);

  useEffect(() => {
    // The listener is on window, so a list behind a panel must switch itself off.
    if (!enabled) return;

    function onKeyDown(event: KeyboardEvent) {
      const step = STEPS[event.key];
      if (!step || !length || event.metaKey || event.ctrlKey || event.altKey) return;

      event.preventDefault();
      const next = Math.min(Math.max(cursor + step, 0), length - 1);
      setCursor(next);
      const row = rows.current[next];
      row?.focus({ preventScroll: true });
      row?.scrollIntoView({ block: "nearest" });
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [cursor, length, enabled]);

  return { cursor, setCursor, rows };
}

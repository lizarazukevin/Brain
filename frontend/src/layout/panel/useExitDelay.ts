import { useBlocker } from "@tanstack/react-router";
import { useState } from "react";

/** Holds navigation away from this route for `ms`, so an exit animation can play. */
export function useExitDelay(ms: number) {
  const [closing, setClosing] = useState(false);

  useBlocker({
    enableBeforeUnload: false,
    shouldBlockFn: async ({ current, next }) => {
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reducedMotion || current.routeId === next.routeId) return false;

      setClosing(true);
      await new Promise((resolve) => setTimeout(resolve, ms));
      return false;
    },
  });

  return closing;
}

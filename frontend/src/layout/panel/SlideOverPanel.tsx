import { useNavigate } from "@tanstack/react-router";

import { focusWhileMounted, CloseLink } from "#/layout";

import { useExitDelay } from "./useExitDelay";
import { useParentRoute } from "./useParentRoute";

import type { CSSProperties, ReactNode } from "react";

const EXIT_MS = 300;

type SlideOverPanelProps = {
  label: string;
  color?: string;
  children: ReactNode;
};

const DEFAULT_COLOR = "var(--color-gold)";

/** Slide-over shell: layout, focus, closing. Knows nothing about career data. */
export function SlideOverPanel({ label, color = DEFAULT_COLOR, children }: SlideOverPanelProps) {
  const closing = useExitDelay(EXIT_MS);
  const navigate = useNavigate();
  const parent = useParentRoute();

  return (
    <div data-split={closing ? "closing" : "open"} className="absolute inset-0 z-30">
      <CloseLink
        aria-label="Close detail"
        tabIndex={-1}
        className="absolute inset-y-0 left-0 w-[calc(100%-var(--detail-w))]"
      />
      <section
        ref={focusWhileMounted}
        tabIndex={-1}
        role="dialog"
        aria-label={label}
        onKeyDown={(e) => e.key === "Escape" && navigate(parent)}
        style={{ "--aura": color } as CSSProperties}
        className="relative ml-auto flex h-full min-h-0 w-(--detail-w) flex-col overflow-hidden shadow-aura outline-none [translate:calc((1-var(--p))*100%)_0]"
      >
        <span aria-hidden className="absolute inset-y-0 left-0 z-10 w-0.75 bg-(--aura)" />
        {children}
      </section>
    </div>
  );
}

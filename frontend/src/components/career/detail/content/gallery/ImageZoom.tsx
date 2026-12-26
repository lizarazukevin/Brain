import { ChevronLeft, ChevronRight } from "lucide-react";

import { focusWhileMounted } from "#/layout";

import type { Media } from "#/api/schemas/shared";
import type { KeyboardEvent } from "react";

type ImageZoomProps = {
  media: Media[];
  index: number;
  onIndexChange: (index: number) => void;
  onClose: () => void;
};

const NAV_BUTTON =
  "z-10 rounded-full border border-gold/25 bg-space-dark/70 p-2.5 text-gold/80 backdrop-blur-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50 " +
  "lg:absolute lg:top-1/2 lg:-translate-y-1/2 lg:p-2 " +
  "short:static! short:translate-y-0! " +
  "not-aria-disabled:cursor-pointer not-aria-disabled:hover:border-gold/50 not-aria-disabled:hover:text-gold aria-disabled:opacity-20";

const SIDE = {
  previous: "lg:left-[max(0.5rem,calc(50%-20.5rem))]",
  next: "lg:right-[max(0.5rem,calc(50%-20.5rem))]",
};

type NavButtonProps = { direction: "previous" | "next"; disabled: boolean; onClick: () => void };

/** `aria-disabled` keeps focus on the button at either end; the parent ignores the click. */
function NavButton({ direction, disabled, onClick }: NavButtonProps) {
  const isPrevious = direction === "previous";
  const Icon = isPrevious ? ChevronLeft : ChevronRight;

  return (
    <button
      type="button"
      aria-label={isPrevious ? "Previous image" : "Next image"}
      aria-disabled={disabled}
      onClick={onClick}
      className={`${NAV_BUTTON} ${SIDE[direction]}`}
    >
      <Icon aria-hidden className="size-5" />
    </button>
  );
}

/** Enlarged image confined to the panel. Click or Esc closes only this layer. */
export function ImageZoom({ media, index, onIndexChange, onClose }: ImageZoomProps) {
  const current = media[index];
  const hasMultiple = media.length > 1;

  const go = (delta: number) => {
    const next = index + delta;
    if (next >= 0 && next < media.length) onIndexChange(next);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (!["Escape", "ArrowLeft", "ArrowRight"].includes(e.key)) return;
    e.stopPropagation();
    if (e.key === "Escape") return onClose();
    // Take focus off a clicked arrow so it doesn't light up.
    e.currentTarget.focus();
    go(e.key === "ArrowLeft" ? -1 : 1);
  };

  return (
    <div
      ref={focusWhileMounted}
      tabIndex={-1}
      onKeyDown={onKeyDown}
      className="absolute inset-0 z-20 flex flex-col bg-space-dark/97 outline-none short:grid short:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] short:grid-rows-[minmax(0,1fr)]"
    >
      <button
        type="button"
        aria-label="Close image preview"
        onClick={onClose}
        className="flex min-h-0 w-full flex-1 justify-center py-4 outline-none sm:py-8 short:py-3"
      >
        <span className={`flex w-full max-w-2xl px-4 ${hasMultiple ? "lg:px-16 short:px-4!" : ""}`}>
          <span className="flex min-w-0 flex-1 flex-col items-center justify-center gap-3 @container-size">
            <img
              src={current.image}
              alt={current.caption}
              className={`max-w-full cursor-zoom-out rounded-lg ${
                current.caption ? "max-h-[calc(100cqh-3rem)]" : "max-h-[100cqh]"
              }`}
            />
            {current.caption && (
              <span className="line-clamp-2 text-sm text-gold/80">{current.caption}</span>
            )}
          </span>
        </span>
      </button>

      {hasMultiple && (
        <div className="flex shrink-0 items-center justify-center gap-6 pb-4 short:grid short:grid-cols-2 short:place-content-center short:justify-items-center short:gap-3 short:px-2 short:pb-0">
          <NavButton direction="previous" disabled={index === 0} onClick={() => go(-1)} />
          <span className="min-w-[7ch] text-center text-xs text-gold/70 short:order-last short:col-span-2">
            {index + 1} / {media.length}
          </span>
          <NavButton direction="next" disabled={index === media.length - 1} onClick={() => go(1)} />
        </div>
      )}
    </div>
  );
}

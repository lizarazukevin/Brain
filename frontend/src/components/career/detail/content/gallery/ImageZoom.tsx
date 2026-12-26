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
  "pointer-events-auto absolute top-1/2 z-10 -translate-y-1/2 rounded-full border border-gold/25 bg-space-dark/70 p-2 text-gold/80 backdrop-blur-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50 " +
  "not-aria-disabled:cursor-pointer not-aria-disabled:hover:border-gold/50 not-aria-disabled:hover:text-gold aria-disabled:opacity-20";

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
      className={`${NAV_BUTTON} ${isPrevious ? "left-2" : "right-2"}`}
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

  const onKeyDown = (e: KeyboardEvent) => {
    if (!["Escape", "ArrowLeft", "ArrowRight"].includes(e.key)) return;
    e.stopPropagation();
    if (e.key === "Escape") onClose();
    else go(e.key === "ArrowLeft" ? -1 : 1);
  };

  return (
    <div className="absolute inset-0 z-20" onKeyDown={onKeyDown}>
      <button
        type="button"
        ref={focusWhileMounted}
        aria-label="Close image preview"
        onClick={onClose}
        className="flex size-full justify-center bg-space-dark/97 py-4 outline-none sm:py-8 short:py-6"
      >
        <span className={`flex w-full max-w-2xl ${hasMultiple ? "px-12" : "px-4"}`}>
          {/* A size container, so the image can measure the room it has. */}
          <span className="flex min-w-0 flex-1 flex-col items-center justify-center gap-3 [container-type:size]">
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
        <div className="pointer-events-none absolute inset-y-0 left-1/2 z-10 w-full max-w-2xl -translate-x-1/2">
          <NavButton direction="previous" disabled={index === 0} onClick={() => go(-1)} />
          <NavButton direction="next" disabled={index === media.length - 1} onClick={() => go(1)} />
        </div>
      )}
    </div>
  );
}

import type { ReactNode } from "react";

type YearHeaderProps = {
  year: number | undefined;
  controls: ReactNode;
  /** Color and glow of the big year. */
  yearClassName: string;
  /** Prev/next arrows render only when both handlers are given (phone). */
  onPrev?: () => void;
  onNext?: () => void;
  canPrev?: boolean;
  canNext?: boolean;
};

export const ARROW =
  "flex size-7 items-center justify-center rounded-sm border border-space-border/50 text-gold/70 transition-colors hover:border-llama hover:text-llama disabled:pointer-events-none disabled:opacity-30";

/** Focused year (big, bold) on the left, sort + filter on the right. */
export function YearHeader({
  year,
  controls,
  yearClassName,
  onPrev,
  onNext,
  canPrev = true,
  canNext = true,
}: YearHeaderProps) {
  return (
    <div className="mb-3 flex shrink-0 items-center justify-between gap-2">
      <div className="flex items-center gap-3">
        <span
          aria-live="polite"
          className={`min-w-[4ch] text-4xl leading-none font-extrabold tracking-tight ${yearClassName}`}
        >
          {year}
        </span>
        {onPrev && onNext && (
          <div className="flex gap-1">
            <button
              type="button"
              aria-label="Previous year"
              disabled={!canPrev}
              onClick={onPrev}
              className={ARROW}
            >
              ‹
            </button>
            <button
              type="button"
              aria-label="Next year"
              disabled={!canNext}
              onClick={onNext}
              className={ARROW}
            >
              ›
            </button>
          </div>
        )}
      </div>
      <div className="flex items-center gap-2">{controls}</div>
    </div>
  );
}

import { ARROW } from "../YearHeader";

type LandscapeHeaderProps = {
  year: number | undefined;
  canPrev: boolean;
  canNext: boolean;
  onPrev: () => void;
  onNext: () => void;
};

/** Title on the left; the focused year with prev/next takes the stats' place on the right. */
export function LandscapeHeader({ year, canPrev, canNext, onPrev, onNext }: LandscapeHeaderProps) {
  return (
    <div className="mb-2 flex shrink-0 items-center justify-between gap-3 border-b border-space-border/60 pb-2">
      <div>
        <p className="mb-2 text-xs text-gold opacity-80">// SYSTEM.LOG</p>
        <h1 className="text-3xl font-bold tracking-tight text-offwhite sm:text-4xl">
          Career Graph
        </h1>
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-label="Previous year"
          disabled={!canPrev}
          onClick={onPrev}
          className={ARROW}
        >
          ‹
        </button>
        <span
          aria-live="polite"
          className="min-w-[4ch] text-center text-3xl leading-none font-extrabold tracking-tight text-gold [text-shadow:0_0_12px_rgba(173,139,92,0.6)]"
        >
          {year}
        </span>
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
    </div>
  );
}

import { CONTROL_BUTTON } from "./controlButton";

type SortToggleProps = { newestFirst: boolean; onToggle: () => void };

export function SortToggle({ newestFirst, onToggle }: SortToggleProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={
        newestFirst
          ? "Showing newest first. Switch to oldest first"
          : "Showing oldest first. Switch to newest first"
      }
      className={`${CONTROL_BUTTON} text-xs`}
    >
      <span
        aria-hidden
        className={`inline-block transition-transform duration-300 ${newestFirst ? "" : "rotate-180"}`}
      >
        ↓
      </span>
      <span className="hidden sm:inline short:hidden">
        {newestFirst ? "now → origin" : "origin → now"}
      </span>
    </button>
  );
}

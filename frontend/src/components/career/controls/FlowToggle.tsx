type FlowToggleProps = { newestFirst: boolean; onToggle: () => void };

export function FlowToggle({ newestFirst, onToggle }: FlowToggleProps) {
  return (
    <button
      onClick={onToggle}
      aria-label={
        newestFirst
          ? "Showing newest first. Switch to oldest first"
          : "Showing oldest first. Switch to newest first"
      }
      className="flex size-8 items-center justify-center rounded-sm border border-space-border/50 text-xs text-gold/70 transition-colors hover:border-llama hover:text-llama sm:size-auto sm:gap-2 sm:px-3 sm:py-1.5 short:size-8 short:gap-0 short:p-0"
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

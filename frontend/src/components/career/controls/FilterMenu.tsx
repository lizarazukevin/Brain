import { useEffect, useRef, useState } from "react";

import { CONTROL_BUTTON } from "./controlButton";

import type { TimelineFilter } from "../data/types";

const FILTERS: TimelineFilter[] = ["all", "experience", "project", "education"];

type FilterMenuProps = {
  active: TimelineFilter;
  counts: Record<TimelineFilter, number>;
  onChange: (filter: TimelineFilter) => void;
};

export function FilterMenu({ active, counts, onChange }: FilterMenuProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  // Registers event listeners only when the filter is opened
  useEffect(() => {
    if (!open) return;
    const close = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative text-xs">
      <button
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Filter: ${active}`}
        onClick={() => setOpen((v) => !v)}
        className={`relative ${CONTROL_BUTTON}`}
      >
        <svg
          aria-hidden
          viewBox="0 0 16 16"
          className="size-3.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M2 3h12L9.5 8.5V13l-3-1.5V8.5z" />
        </svg>
        {active !== "all" && (
          <span
            aria-hidden
            className="absolute -top-1 -right-1 size-2 rounded-full bg-llama sm:hidden short:block"
          />
        )}
        <span className="hidden text-gold/50 sm:inline short:hidden">filter</span>
        <span className="hidden text-llama sm:inline short:hidden">{active}</span>
        <span
          aria-hidden
          className={`hidden transition-transform sm:inline ${open ? "rotate-180" : ""} short:hidden`}
        >
          ▾
        </span>
      </button>

      {open && (
        <ul
          role="listbox"
          className="absolute right-0 top-full z-30 mt-1 w-44 overflow-hidden rounded-md border border-space-border bg-space-dark/95 py-1 backdrop-blur-md short:top-0 short:right-full short:mr-1 short:mt-0"
        >
          {FILTERS.map((value) => (
            <li key={value} role="option" aria-selected={active === value}>
              <button
                onClick={() => {
                  onChange(value);
                  setOpen(false);
                }}
                className={`flex w-full items-center justify-between px-3 py-1.5 text-left transition-colors hover:bg-llama/10 ${
                  active === value ? "text-llama" : "text-gold/70"
                }`}
              >
                <span>{value}</span>
                <span className="opacity-60">{counts[value]}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

import { ChevronDown, Funnel } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { CONTROL_BUTTON } from "./controlButton";

type FilterMenuProps<T extends string> = {
  /** The first option is the unfiltered default, usually "all". */
  options: readonly T[];
  active: T;
  counts: Record<T, number>;
  onChange: (value: T) => void;
};

export function FilterMenu<T extends string>({
  options,
  active,
  counts,
  onChange,
}: FilterMenuProps<T>) {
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
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Filter: ${active}`}
        onClick={() => setOpen((v) => !v)}
        className={`relative ${CONTROL_BUTTON}`}
      >
        <Funnel aria-hidden className="size-3.5" />
        {active !== options[0] && (
          <span
            aria-hidden
            className="absolute -top-1 -right-1 size-2 rounded-full bg-llama lg:hidden short:block"
          />
        )}
        <span className="hidden text-gold/50 lg:inline short:hidden">filter</span>
        <span className="hidden text-llama lg:inline short:hidden">{active}</span>
        <ChevronDown
          aria-hidden
          className={`hidden size-3.5 transition-transform lg:inline short:hidden ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <ul
          role="listbox"
          className="absolute right-0 top-full z-30 mt-1 w-44 overflow-hidden rounded-md border border-space-border bg-space-dark/95 py-1 backdrop-blur-md short:top-0 short:right-full short:mr-1 short:mt-0"
        >
          {options.map((value) => (
            <li key={value} role="option" aria-selected={active === value}>
              <button
                type="button"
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

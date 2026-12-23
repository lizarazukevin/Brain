import { ChevronLeft, ChevronRight } from "lucide-react";

type YearArrowProps = {
  label: string;
  direction: "left" | "right";
  disabled: boolean;
  onClick: () => void;
};

export function YearArrow({ label, direction, disabled, onClick }: YearArrowProps) {
  const Icon = direction === "left" ? ChevronLeft : ChevronRight;

  return (
    <button
      type="button"
      aria-label={label}
      className="flex size-7 cursor-pointer items-center justify-center rounded-sm border border-space-border/50 text-gold/70 transition-colors hover:border-llama hover:text-llama disabled:pointer-events-none disabled:opacity-30"
      disabled={disabled}
      onClick={onClick}
    >
      <Icon aria-hidden="true" size={16} />
    </button>
  );
}

import { ArrowDown, ArrowUp, CornerDownLeft } from "lucide-react";

/** Footer hint for the blog list; hidden where there is no keyboard cursor. */
export function KeyHints() {
  return (
    <p className="hidden items-center gap-1 text-xs text-gold/60 sm:flex short:hidden">
      <ArrowUp size={12} strokeWidth={2} /> <ArrowDown size={12} strokeWidth={2} /> / j k move ·{" "}
      <CornerDownLeft size={12} strokeWidth={2} /> open
    </p>
  );
}

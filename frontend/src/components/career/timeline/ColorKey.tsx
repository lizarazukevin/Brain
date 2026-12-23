import { PILL_TYPE_LEGEND } from "../data/pillStyle";

export function ColorKey({ className = "" }: { className?: string }) {
  return (
    <ul
      aria-label="Color key"
      className={`flex flex-wrap gap-x-4 gap-y-1 text-xs text-gold/70 ${className}`}
    >
      {PILL_TYPE_LEGEND.map(({ name, color }) => (
        <li key={name} className="flex items-center gap-2">
          <span aria-hidden className="h-3 w-0.75" style={{ backgroundColor: color }} />
          {name}
        </li>
      ))}
    </ul>
  );
}

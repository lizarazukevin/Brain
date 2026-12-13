import { Fragment, type ReactNode } from "react";

export type DetailRow = { label: string; value: ReactNode };

/** Two-column label/value list. Pass row spacing and alignment through `className`. */
export function DetailList({
  rows,
  className = "gap-y-1",
}: {
  rows: DetailRow[];
  className?: string;
}) {
  return (
    <dl className={`grid grid-cols-[auto_1fr] gap-x-4 text-sm ${className}`}>
      {rows.map(({ label, value }) => (
        <Fragment key={label}>
          <dt className="text-gold">{label}</dt>
          <dd className="text-offwhite/85">{value}</dd>
        </Fragment>
      ))}
    </dl>
  );
}

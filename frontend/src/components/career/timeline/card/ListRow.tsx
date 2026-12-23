import { Link } from "@tanstack/react-router";

import { formatEndDate, formatNumericDate } from "../../data/dates";
import { CompanyLogo } from "../../logo";
import { TypePill } from "../TypePill";

import type { TimelineItem } from "../../data/types";
import type { CSSProperties } from "react";

export function ListRow({ item }: { item: TimelineItem }) {
  const meta = [item.subtitle, item.location].filter(Boolean).join(" · ");

  return (
    <Link
      to="/career/$slug"
      params={{ slug: item.slug }}
      className="relative flex items-center gap-3 overflow-hidden rounded-md py-2 pr-2 pl-3 outline-none hover:bg-offwhite/5 focus-visible:ring-2 focus-visible:ring-(--tone)/60 focus-visible:ring-inset"
      style={{ "--aura": item.glowColor, "--tone": item.pill.color } as CSSProperties}
    >
      <span aria-hidden className="absolute inset-y-0 left-0 w-0.75 bg-(--tone)" />
      <CompanyLogo item={item} size="sm" />

      <span className="grid min-w-0 flex-1 grid-cols-1 lg:grid-cols-2 lg:items-center lg:gap-3">
        <span title={item.title} className="truncate font-bold text-white">
          {item.title}
        </span>
        {meta && (
          <span title={meta} className="truncate text-xs text-gold/60 lg:text-center">
            {meta}
          </span>
        )}
      </span>

      <span className="flex w-32 shrink-0 justify-end max-sm:sr-only">
        <TypePill item={item} />
      </span>
      <span className="flex shrink-0 flex-col items-center whitespace-nowrap text-xs leading-tight text-gold/70 sm:flex-row sm:gap-[1ch]">
        <span>{formatNumericDate(item.startDate)}</span>
        <span aria-hidden className="text-gold/40">
          <span className="sm:hidden">↓</span>
          <span className="max-sm:hidden">→</span>
        </span>
        <span className="sr-only">to</span>
        <span>{formatEndDate(item.endDate)}</span>
      </span>
    </Link>
  );
}

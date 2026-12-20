import { Link } from "@tanstack/react-router";
import { Fragment, type CSSProperties } from "react";

import { Pill } from "#/components/ui";

import { formatNumericRange } from "../../data/dates";
import { getTypePill } from "../../data/typePill";
import { CompanyLogo } from "../../logo";
import { CareerShareButton } from "../../share";

import type { TimelineItem } from "../../data/types";

/** `truncate` that lets go while the card is peeked open. */
const PEEK_TRUNCATE =
  "truncate group-hover/card:overflow-visible group-hover/card:text-clip group-hover/card:whitespace-normal group-focus-visible/card:overflow-visible group-focus-visible/card:text-clip group-focus-visible/card:whitespace-normal";

/** Collapsed by default; opens briskly, closes slowly so the retreat is calm. */
const REVEAL_MOTION =
  "grid grid-rows-[0fr] opacity-0 transition-[grid-template-rows,opacity] duration-650 ease-in-out motion-reduce:transition-none " +
  "group-hover/card:grid-rows-[1fr] group-hover/card:opacity-100 group-hover/card:duration-380 group-hover/card:ease-out " +
  "group-focus-visible/card:grid-rows-[1fr] group-focus-visible/card:opacity-100 group-focus-visible/card:duration-380 group-focus-visible/card:ease-out";

export function TimelineCard({ item }: { item: TimelineItem }) {
  return (
    <Link
      to="/career/$slug"
      params={{ slug: item.slug }}
      draggable={false}
      className="group/card block w-90 shrink-0 outline-none"
    >
      <article
        className="relative flex w-full flex-col overflow-hidden rounded-xl border border-aura bg-space-dark/90 backdrop-blur-md transition-shadow duration-300 hover:shadow-aura group-focus-visible/card:ring-2 group-focus-visible/card:ring-(--aura)/60"
        style={{ "--aura": item.glowColor } as CSSProperties}
      >
        <span aria-hidden className="absolute inset-y-0 left-0 w-0.75 bg-(--aura)" />

        <div className="flex flex-col gap-4 p-4">
          <CardHeading item={item} />
          <CardMeta item={item} />
        </div>

        <CardReveal item={item} />
      </article>
    </Link>
  );
}

function CardHeading({ item }: { item: TimelineItem }) {
  return (
    <div className="flex min-w-0 items-start gap-3">
      <CompanyLogo item={item} size="sm" />

      <div className="flex min-h-11 min-w-0 flex-1 flex-col justify-center">
        <h3
          title={item.title}
          className={`text-[1.4rem] leading-tight font-extrabold tracking-[-0.045em] text-white ${PEEK_TRUNCATE}`}
        >
          {item.title}
        </h3>
        <span aria-hidden className="mt-2 block h-0.75 w-9 rounded-full bg-(--aura)" />
      </div>
      <CareerShareButton item={item} />
    </div>
  );
}

/** 2 columns x 2 rows: company + pill, location + date range. */
function CardMeta({ item }: { item: TimelineItem }) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-2">
      <p title={item.subtitle} className={`text-base font-bold text-gold ${PEEK_TRUNCATE}`}>
        {item.subtitle}
      </p>
      <div className="justify-self-end">
        <Pill>{getTypePill(item).title}</Pill>
      </div>

      <p title={item.location} className={`text-sm text-gold/60 ${PEEK_TRUNCATE}`}>
        {item.location}
      </p>
      <p className="justify-self-end text-sm whitespace-nowrap text-gold/70">
        {formatNumericRange(item.startDate, item.endDate)}
      </p>
    </div>
  );
}

/** Objective and label/value details under a divider; renders nothing if there's no content. */
function CardReveal({ item }: { item: TimelineItem }) {
  const details = item.details ?? [];
  if (item.summary === "" && details.length === 0) return null;

  return (
    <div className={REVEAL_MOTION}>
      <div className="min-h-0 overflow-hidden">
        <span aria-hidden className="mx-auto block h-px w-9/10 bg-space-border" />

        <div className="flex flex-col gap-3 px-4 pt-3 pb-4">
          {item.summary !== "" && (
            <p className="text-sm leading-relaxed text-offwhite/85">{item.summary}</p>
          )}

          {details.length > 0 && (
            <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
              {details.map((d) => (
                <Fragment key={d.label}>
                  <dt className="text-gold/60">{d.label}</dt>
                  <dd className="text-offwhite/85">{d.value}</dd>
                </Fragment>
              ))}
            </dl>
          )}
        </div>
      </div>
    </div>
  );
}

import { SessionDivider } from "#/layout";

import { groupByStartYear } from "../../data/yearGroup";
import { ListRow } from "../card/ListRow.tsx";

import type { TimelineBodyProps } from "./types.ts";

export function ListTimeline({ years }: TimelineBodyProps) {
  return (
    <div className="min-h-0 flex-1 overflow-y-auto pt-4 pr-3 scrollbar-gutter-stable">
      {groupByStartYear(years).map(({ year, items }) => (
        <section
          key={year}
          aria-labelledby={`year-${year}`}
          className={`mb-4 md:grid md:grid-cols-[4.5rem_minmax(0,1fr)] md:gap-x-4`}
        >
          <div className="col-span-full pb-4">
            <SessionDivider dashed />
          </div>
          <h2
            id={`year-${year}`}
            className="mb-1 whitespace-nowrap text-xs font-normal text-gold/80 md:sticky md:top-0 md:mb-0 md:self-start md:py-2 md:leading-11"
          >
            {"// "}
            {year}
            {" >"}
          </h2>
          <ul className="flex min-w-0 flex-col gap-1">
            {items.map((item) => (
              <li key={item.id}>
                <ListRow item={item} />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

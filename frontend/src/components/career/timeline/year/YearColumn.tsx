import { useRef } from "react";

import { TimelineCard } from "../card/TimelineCard";
import { useFadeY } from "../scroll/useScrollFade";

import type { YearGroup } from "../../data/yearGroup";

/** One year's cards, scrolling vertically. */
export function YearColumn({ group, index }: { group: YearGroup; index: number }) {
  const ref = useRef<HTMLElement>(null);
  useFadeY(ref);

  return (
    <section
      ref={ref}
      data-year-index={index}
      aria-label={String(group.year)}
      className="fade-y min-h-0 min-w-0 shrink-0 basis-full snap-start overflow-y-auto hide-scrollbar"
    >
      <h2 className="sr-only">{group.year}</h2>
      <ul className="flex flex-col gap-2 px-1 pb-4">
        {group.entries.map(({ item }) => (
          <li key={item.id} className="min-w-0 *:w-full!">
            <TimelineCard item={item} />
          </li>
        ))}
      </ul>
    </section>
  );
}

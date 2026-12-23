import { useRef } from "react";

import { OrbNode } from "#/components/ui/OrbNode";
import { SessionDivider } from "#/layout";

import { TimelineCard } from "../card/TimelineCard";
import { useDragScroll } from "../scroll/useDragScroll";
import { useFadeX } from "../scroll/useScrollFade";

import type { YearGroup } from "../../data/yearGroup";
import type { SyntheticEvent } from "react";

type YearRowProps = {
  group: YearGroup;
  index: number;
  onSelect: (index: number) => void;
};

/** One year's cards, scrolling sideways. */
export function YearRow({ group, index, onSelect }: YearRowProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const edges = useFadeX(scrollerRef);
  const dragScroll = useDragScroll();

  const bringIntoFocus = (e: SyntheticEvent<HTMLElement>) => {
    if (e.currentTarget.hasAttribute("data-out")) onSelect(index);
  };

  return (
    <section
      data-year-index={index}
      aria-label={String(group.year)}
      onClick={bringIntoFocus}
      onFocus={bringIntoFocus}
      className="group/section snap-center scroll-mb-10 short:scroll-mb-0 transition-[opacity,filter] duration-150 ease-out motion-reduce:transition-none data-out:cursor-pointer"
      style={{
        opacity: "calc(1 - var(--t, 0) * 0.7)",
        filter: "blur(calc(var(--t, 0) * 3px))",
      }}
    >
      <h2 className="sr-only">{group.year}</h2>

      <div
        ref={scrollerRef}
        {...dragScroll}
        data-start={edges.start ? "" : undefined}
        data-end={edges.end ? "" : undefined}
        className="fade-x cursor-grab select-none overflow-x-auto overflow-y-hidden hide-scrollbar snap-x snap-mandatory active:cursor-grabbing active:snap-none group-data-out/section:pointer-events-none"
      >
        <ul className="relative flex w-max min-w-full flex-row items-stretch gap-4 px-4 pt-1 pb-2">
          <li
            aria-hidden
            role="presentation"
            className="pointer-events-none absolute inset-x-0 top-6 short:hidden"
          >
            <SessionDivider dashed />
          </li>

          {group.entries.map(({ item, continued }, i) => (
            <li key={item.id} className="relative z-10 flex shrink-0 flex-col">
              <div
                data-orb-row
                className="flex h-10 shrink-0 items-center justify-center short:hidden"
                style={{ opacity: "calc(1 - var(--t, 0) * 3)" }}
              >
                <OrbNode color={item.glowColor} dim={continued} delay={i * 400} />
              </div>
              <TimelineCard item={item} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

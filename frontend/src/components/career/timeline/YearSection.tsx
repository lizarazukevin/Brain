import { useRef } from "react";
import type { SyntheticEvent } from "react";
import { TimelineCard } from "./TimelineCard";
import { OrbNode } from "./OrbNode";
import { useScrollEdges } from "./useScrollEdges";
import type { YearGroup } from "../timeline-data/timeline";

type YearSectionProps = {
  group: YearGroup;
  index: number;
  onSelect: (index: number) => void;
};

export function YearSection({ group, index, onSelect }: YearSectionProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const edges = useScrollEdges(scrollerRef);
  const drag = useRef({ x: 0, left: 0, down: false });

  const bringIntoFocus = (e: SyntheticEvent<HTMLElement>) => {
    if (e.currentTarget.hasAttribute("data-out")) onSelect(index);
  };

  return (
    <section
      data-year-index={index}
      aria-label={String(group.year)}
      onClick={bringIntoFocus}
      onFocus={bringIntoFocus}
      className="group snap-start scroll-mt-2 transition-[opacity,filter] duration-150 ease-out motion-reduce:transition-none data-out:cursor-pointer"
      style={{
        opacity: "calc(1 - var(--t, 0) * 0.7)",
        filter: "blur(calc(var(--t, 0) * 3px))",
      }}
    >
      <h2 className="sr-only">{group.year}</h2>

      <div
        ref={scrollerRef}
        onPointerDown={(e) => {
          if (e.pointerType !== "mouse" || e.button !== 0) return;
          drag.current = { x: e.clientX, left: e.currentTarget.scrollLeft, down: true };
        }}
        onPointerMove={(e) => {
          const el = e.currentTarget;
          const d = drag.current;
          if (!d.down || e.buttons === 0) {
            d.down = false;
            return;
          }
          const dx = e.clientX - d.x;
          if (!el.hasPointerCapture(e.pointerId)) {
            if (Math.abs(dx) < 4) return; // still a click, leave the card alone
            el.setPointerCapture(e.pointerId);
          }
          el.scrollLeft = d.left - dx;
        }}
        onPointerUp={() => {
          drag.current.down = false;
        }}
        data-start={edges.start ? "" : undefined}
        data-end={edges.end ? "" : undefined}
        className="fade-x cursor-grab select-none overflow-x-auto overflow-y-hidden hide-scrollbar snap-x snap-mandatory active:cursor-grabbing active:snap-none group-data-out/section:pointer-events-none"
      >
        <ul className="relative flex w-max min-w-full flex-row items-stretch gap-4 px-4 pt-1 pb-2">
          <li
            aria-hidden
            role="presentation"
            className="pointer-events-none absolute inset-x-0 top-6 border-t border-dashed border-space-border/60"
          />

          {group.entries.map(({ item, continued }, i) => (
            <li key={item.id} className="relative z-10 flex shrink-0 flex-col">
              <div
                className="flex h-10 shrink-0 items-center justify-center"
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

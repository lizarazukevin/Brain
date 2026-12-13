import { EmptyTimeline } from "../layout";
import { YearRow } from "./YearRow";

import type { YearGroup } from "../../data/yearGroup";
import type { RefObject } from "react";

type YearStackProps = {
  scrollRef: RefObject<HTMLDivElement | null>;
  years: YearGroup[];
  onSelect: (index: number) => void;
  className?: string;
};

/** The vertically scrolling stack of year rows. */
export function YearStack({ scrollRef, years, onSelect, className = "" }: YearStackProps) {
  return (
    <div
      ref={scrollRef}
      className={`relative min-h-0 min-w-0 flex-1 snap-y snap-proximity overflow-y-auto hide-scrollbar data-dragging:snap-none ${className}`}
    >
      {years.length === 0 ? (
        <EmptyTimeline className="h-full" />
      ) : (
        <div
          className="flex flex-col gap-3 py-2"
          style={{ paddingBottom: "calc(0.5rem + var(--tail, 0px))" }}
        >
          {years.map((group, index) => (
            <YearRow key={group.year} group={group} index={index} onSelect={onSelect} />
          ))}
        </div>
      )}
    </div>
  );
}

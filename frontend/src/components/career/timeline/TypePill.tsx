import { Pill } from "#/components/ui";

import type { TimelineItem } from "../data/types";
import type { CSSProperties } from "react";

/** The item's type chip. Sets its own `--tone`, so it works anywhere. */
export function TypePill({ item }: { item: TimelineItem }) {
  return (
    <span className="block w-fit" style={{ "--tone": item.pill.color } as CSSProperties}>
      <Pill tone="border-tone bg-tone-tint text-(--tone)">{item.pill.title}</Pill>
    </span>
  );
}

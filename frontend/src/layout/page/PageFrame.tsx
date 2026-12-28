import type { ReactNode } from "react";

type PageFrameProps = {
  /** Receives the classes that place the key in the header. */
  keySlot?: (className: string) => ReactNode;
  controls?: ReactNode;
  children: ReactNode;
};

//          Normal                     Short landscape
//          ┌──────────────────────┐   ┌──────────────────┬──────────┐
// (HEADER) │ key         controls │   │       key        │ controls │
//          ├──────────────────────┤   ├──────────────────┤ (stacked)│
// (BODY)   │ content              │   │ content          │          │
//          └──────────────────────┘   └──────────────────┴──────────┘

// A column normally; a two-column grid on short landscape screens.
const FRAME =
  "flex min-h-0 flex-1 flex-col gap-6 " +
  "short:grid short:grid-cols-[minmax(0,1fr)_auto] short:grid-rows-[auto_minmax(0,1fr)] short:gap-x-2 short:gap-y-1";

// The top row. `short:contents` removes this box so its children join the grid above.
const HEADER = "relative z-10 flex shrink-0 items-center justify-end gap-3 short:contents";

// Left of the top row; hidden from `sm` up (the footer shows it), except in landscape.
const KEY =
  "mr-auto sm:hidden short:col-start-1 short:row-start-1 short:mr-0 short:flex short:justify-center";

// Right of the top row; in landscape, a full-height right column with stacked buttons.
const CONTROLS =
  "short:relative short:z-10 short:col-start-2 short:row-span-2 short:row-start-1 short:*:flex-col-reverse";

// Fills the remaining space; in landscape, sits under the key.
const BODY = "flex min-h-0 flex-1 short:col-start-1 short:row-start-2";

export function PageFrame({ keySlot, controls, children }: PageFrameProps) {
  return (
    <div className={FRAME}>
      <div className={HEADER}>
        {keySlot?.(KEY)}
        <div className={CONTROLS}>{controls}</div>
      </div>
      <div className={BODY}>{children}</div>
    </div>
  );
}

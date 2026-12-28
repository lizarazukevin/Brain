import { Session } from "#/layout/";

import type { ReactNode } from "react";

type PageHeaderProps = {
  /** Label text without the `// ` prefix. */
  eyebrow: ReactNode;
  title: ReactNode;
  /** Right of the eyebrow, e.g. the ESC link. */
  action?: ReactNode;
  /** Right of the title, e.g. stats. */
  aside?: ReactNode;
  /** The header supplies page padding itself (detail panel only). */
  inset?: boolean;
};

/** Standard page title block: a flush Session plus the title row and bottom rule. */
export function PageHeader({ eyebrow, title, action, aside, inset = false }: PageHeaderProps) {
  return (
    <header
      className={`shrink-0 border-b border-space-border/60 pb-8 short:pb-2 ${
        inset ? "px-page pt-page" : "mb-8 short:mb-5"
      }`}
    >
      <Session title={eyebrow} action={action} flush>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between short:flex-row short:items-start short:gap-3">
          <h1 className="min-w-0 text-3xl font-bold tracking-tight text-offwhite sm:flex-1 sm:text-4xl short:flex-1 short:text-2xl">
            {title}
          </h1>
          {aside && <div className="shrink-0">{aside}</div>}
        </div>
      </Session>
    </header>
  );
}

import type { ReactNode } from "react";

type SessionProps = {
  /** Label text; the `// ` prefix is added here. */
  title: ReactNode;
  children: ReactNode;
  /** Right of the label, e.g. a close link. */
  action?: ReactNode;
  /** Horizontal page padding, for full-bleed containers. */
  inset?: boolean;
  /** No vertical padding or gap, for headers that sit flush in their container. */
  flush?: boolean;
};

export function Session({ title, children, action, inset = false, flush = false }: SessionProps) {
  const layout = flush ? "" : "flex flex-col gap-4 py-5";

  return (
    <section className={`${layout} ${inset ? "px-page" : ""}`}>
      <div className="mb-2 flex min-h-4 items-center justify-between gap-3 text-xs">
        <p className="text-xs leading-none text-gold/80">
          {"// "}
          {title}
        </p>
        {action}
      </div>
      {children}
    </section>
  );
}

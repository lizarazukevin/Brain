import type { ComponentProps } from "react";

type PillProps = Omit<ComponentProps<"span">, "className"> & {
  /** Color classes. Defaults to the ancestor's `--aura`. */
  tone?: string;
};

export function Pill({ tone = "border-aura bg-aura-tint text-(--aura)", ...props }: PillProps) {
  return (
    <span
      {...props}
      className={`block rounded-sm border px-2 py-1 text-xs leading-none font-bold tracking-widest uppercase ${tone}`}
    />
  );
}

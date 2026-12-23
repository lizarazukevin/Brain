import { FramedImage } from "#/layout";

import type { TimelineItem } from "../data/types";

const SIZES = {
  sm: {
    framed: false,
    className: "size-11 shrink-0",
    background:
      "bg-[radial-gradient(circle_farthest-side_at_center,#fff_30%,color-mix(in_srgb,var(--aura)_40%,white)_130%)]",
    plateClassName: [
      "relative rounded-md border border-aura",
      "after:pointer-events-none after:absolute after:inset-0",
      "after:bg-[repeating-linear-gradient(0deg,rgb(0_0_0/0.1)_0_1px,transparent_1px_3px)]",
    ].join(" "),
    imagePadding: "p-1 drop-shadow-[0_1px_2px_rgb(0_0_0/0.25)]",
    initial: "text-base",
  },
  lg: {
    framed: true,
    className: undefined,
    background:
      "bg-[radial-gradient(circle_farthest-side_at_center,#fff_25%,color-mix(in_srgb,var(--aura)_45%,white)_130%)]",
    plateClassName: [
      "relative ring-1 ring-white/20",
      "after:pointer-events-none after:absolute after:inset-0",
      "after:bg-[repeating-linear-gradient(0deg,rgb(0_0_0/0.15)_0_1px,transparent_1px_3px),radial-gradient(circle,transparent_60%,rgb(0_0_0/0.15)_100%)]",
    ].join(" "),
    imagePadding: "p-8 drop-shadow-[0_3px_6px_rgb(0_0_0/0.5)]",
    initial: "text-5xl",
  },
} as const;

type CompanyLogoProps = { item: TimelineItem; size: keyof typeof SIZES };

/** The item's logo, falling back to an initial. Colored by the nearest `--aura`. */
export function CompanyLogo({ item, size }: CompanyLogoProps) {
  const { initial, ...frame } = SIZES[size];
  const name = item.type === "project" ? item.title : item.subtitle;

  return (
    <FramedImage
      {...frame}
      src={item.logoUrl}
      alt={size === "sm" ? "" : `${name} logo`}
      fit="contain"
      fallback={
        <span
          className={`flex size-full items-center justify-center bg-aura-tint font-bold text-[oklch(from_var(--aura)_min(l,0.55)_c_h)] ${initial}`}
        >
          {name.trim().charAt(0).toUpperCase()}
        </span>
      }
    />
  );
}

import { FramedImage } from "#/layout";

import type { TimelineItem } from "../data/types";

const SIZES = {
  sm: {
    framed: false,
    className: "size-11 shrink-0",
    plateClassName: "rounded-md border border-aura",
    imagePadding: "bg-white/92 p-1",
    initial: "text-base",
  },
  lg: {
    framed: true,
    className: undefined,
    plateClassName: undefined,
    imagePadding: "bg-white/92 p-8",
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
      background=""
      fallback={
        <span
          className={`flex size-full items-center justify-center bg-aura-tint font-bold text-(--aura) ${initial}`}
        >
          {name.trim().charAt(0).toUpperCase()}
        </span>
      }
    />
  );
}

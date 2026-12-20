import { useRouter } from "@tanstack/react-router";

import { ShareButton } from "#/components/ui";

import type { TimelineItem } from "../data/types";
import type { ComponentProps } from "react";

type Props = {
  item: TimelineItem;
  variant?: ComponentProps<typeof ShareButton>["variant"];
};

export function CareerShareButton({ item, variant }: Props) {
  const { href } = useRouter().buildLocation({
    to: "/career/$slug",
    params: { slug: item.slug },
  });

  return <ShareButton href={href} label={`Copy link to ${item.title}`} variant={variant} />;
}

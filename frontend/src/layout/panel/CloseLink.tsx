import { Link } from "@tanstack/react-router";

import { useParentRoute } from "./useParentRoute";

import type { ComponentProps } from "react";

export function CloseLink(props: Omit<ComponentProps<"a">, "href">) {
  const parent = useParentRoute();
  return <Link {...parent} {...props} />;
}

export function EscLink() {
  return (
    <CloseLink
      aria-label="Go back"
      className="shrink-0 text-gold/80 text-xs transition-colors hover:text-(--aura)"
    >
      [ ESC ]
    </CloseLink>
  );
}

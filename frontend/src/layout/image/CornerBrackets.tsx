import { Fragment } from "react";

const BRACKET_CORNERS = [
  "top-0 left-0 border-t-2 border-l-2",
  "top-0 right-0 border-t-2 border-r-2",
  "bottom-0 left-0 border-b-2 border-l-2",
  "bottom-0 right-0 border-b-2 border-r-2",
] as const;

export function CornerBrackets() {
  return (
    <Fragment>
      {BRACKET_CORNERS.map((corner) => (
        <span
          key={corner}
          aria-hidden="true"
          className={`pointer-events-none absolute size-4 border-[color-mix(in_srgb,var(--aura,var(--color-llama))_80%,transparent)] ${corner}`}
        />
      ))}
    </Fragment>
  );
}

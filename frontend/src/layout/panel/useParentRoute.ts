import { useMatch } from "@tanstack/react-router";

/** Navigation options for one level up, e.g. /career/$slug -> /career. */
export function useParentRoute() {
  const from = useMatch({ strict: false }).fullPath;
  return { from, to: ".." } as const;
}

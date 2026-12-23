import { useRouter } from "@tanstack/react-router";
import { useState } from "react";

const MAX_AGE = 60 * 60 * 24 * 90;

export function usePreference<T extends string>(cookie: string, initial: T) {
  const router = useRouter();
  const [value, setValue] = useState(initial);

  function update(next: T) {
    setValue(next);

    document.cookie = [
      `${encodeURIComponent(cookie)}=${encodeURIComponent(next)}`,
      "path=/",
      `max-age=${MAX_AGE}`,
      "samesite=lax",
    ].join("; ");

    void router.invalidate();
  }

  return [value, update] as const;
}

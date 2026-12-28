import { getCookie } from "@tanstack/react-start/server";

type Parsers = Record<string, (value: unknown) => string>;

/** Reads each cookie and runs it through the parser with the same key. */
export function readCookies<P extends Parsers>(cookies: Record<keyof P, string>, parsers: P) {
  return Object.fromEntries(
    Object.entries(parsers).map(([key, parse]) => [key, parse(getCookie(cookies[key]))]),
  ) as { [K in keyof P]: ReturnType<P[K]> };
}

/** Builds a parser that accepts only the listed values. */
export const oneOf =
  <T extends string>(options: readonly T[], fallback: T) =>
  (value: unknown): T =>
    options.find((option) => option === value) ?? fallback;

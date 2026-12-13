/** Pure scroll math: no DOM, no React. `points` are ascending snap positions, one per year. */

/** Rows (not pixels) over which a row fades fully out as the list scrolls away from it. */
const FADE_ROWS = 1.5;

export const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

const smoothstep = (x: number) => x * x * (3 - 2 * x);

/** 0 for the row in focus, easing to 1 at `FADE_ROWS` away. */
export const falloffAt = (rowDistance: number) =>
  smoothstep(clamp(Math.abs(rowDistance) / FADE_ROWS, 0, 1));

/** Fractional year position -> 0..1 along the whole timeline. */
export const progressOf = (position: number, count: number) =>
  count > 1 ? position / (count - 1) : 0;

/** Scroll offset -> fractional year position in [0, n - 1]. */
export function positionAt(points: number[], scroll: number): number {
  const last = points.length - 1;
  if (last < 1 || scroll <= points[0]) return 0;
  if (scroll >= points[last]) return last;
  let i = 0;
  while (points[i + 1] < scroll) i++;
  const span = points[i + 1] - points[i];
  return i + (span === 0 ? 0 : (scroll - points[i]) / span);
}

/** Fractional year position -> scroll offset. Inverse of `positionAt`. */
export function scrollAt(points: number[], position: number): number {
  if (points.length < 2) return points[0] ?? 0;
  const i = Math.min(Math.floor(position), points.length - 2);
  return points[i] + (points[i + 1] - points[i]) * (position - i);
}

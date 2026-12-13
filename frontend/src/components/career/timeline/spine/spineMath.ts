import { clamp } from "../scroll/scrollMath";

/** Position of `index` along a 0...count-1 axis, as a percentage. */
export const percentOf = (index: number, count: number) =>
  count > 1 ? (index / (count - 1)) * 100 : 50;

/** Pointer offset along the track -> fractional year position in [0, count - 1]. */
export const positionOnTrack = (offset: number, length: number, count: number) =>
  clamp((offset / length) * (count - 1), 0, count - 1);

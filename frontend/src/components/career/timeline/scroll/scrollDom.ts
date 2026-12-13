/** Reads and writes on the scroller, so the hook never branches on axis. */
import { clamp } from "./scrollMath";

export type Axis = "x" | "y";

export const sectionsOf = (root: HTMLElement) =>
  Array.from(root.querySelectorAll<HTMLElement>("[data-year-index]"));

const maxScrollOf = (root: HTMLElement, axis: Axis) =>
  Math.max(
    0,
    axis === "y" ? root.scrollHeight - root.clientHeight : root.scrollWidth - root.clientWidth,
  );

export const scrollOf = (root: HTMLElement, axis: Axis) =>
  axis === "y" ? root.scrollTop : root.scrollLeft;

export function setScroll(root: HTMLElement, axis: Axis, offset: number) {
  if (axis === "y") root.scrollTop = offset;
  else root.scrollLeft = offset;
}

export function scrollToOffset(
  root: HTMLElement,
  axis: Axis,
  offset: number,
  behavior: ScrollBehavior,
) {
  root.scrollTo(axis === "y" ? { top: offset, behavior } : { left: offset, behavior });
}

/**
 * Snap position of each year along the axis, one read per section.
 * "y" centers the row in the viewport; "x" aligns it to the start. The clamp
 * keeps the first and last flush at the ends instead of needing dead padding.
 */
export function snapPointsOf(root: HTMLElement, axis: Axis, sections = sectionsOf(root)) {
  const max = maxScrollOf(root, axis);
  return sections.map((el) =>
    axis === "y"
      ? clamp(el.offsetTop + el.offsetHeight / 2 - root.clientHeight / 2, 0, max)
      : clamp(el.offsetLeft, 0, max),
  );
}

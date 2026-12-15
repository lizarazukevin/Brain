/** Ref callback: focuses the element, then restores the previous focus when it unmounts. */
export function focusWhileMounted(node: HTMLElement | null) {
  const previous = document.activeElement as HTMLElement | null;
  node?.focus({ preventScroll: true });
  return () => previous?.focus();
}

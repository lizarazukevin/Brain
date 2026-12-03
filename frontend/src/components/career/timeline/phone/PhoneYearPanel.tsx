import { useEffect, useRef } from "react";
import { TimelineCard } from "../TimelineCard";
import type { YearGroup } from "../../timeline-data/timeline";

/** Max height of the top/bottom fade inside a year. */
const FADE_PX = 40;

/** One year's cards. Scrolls vertically on its own and fades at the top and bottom. */
export function PhoneYearPanel({ group, index }: { group: YearGroup; index: number }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      const max = el.scrollHeight - el.clientHeight;
      el.style.setProperty("--fade-top", `${Math.min(el.scrollTop, FADE_PX)}px`);
      el.style.setProperty(
        "--fade-bottom",
        `${Math.max(0, Math.min(max - el.scrollTop, FADE_PX))}px`,
      );
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    const ro = new ResizeObserver(update);
    ro.observe(el);
    if (el.firstElementChild) ro.observe(el.firstElementChild);
    return () => {
      el.removeEventListener("scroll", update);
      ro.disconnect();
    };
  }, []);

  return (
    <section
      ref={ref}
      data-year-index={index}
      aria-label={String(group.year)}
      className="fade-y min-h-0 min-w-0 shrink-0 basis-full snap-start overflow-y-auto hide-scrollbar"
    >
      <h2 className="sr-only">{group.year}</h2>
      <ul className="flex flex-col gap-2 px-1 pb-4">
        {group.entries.map(({ item }) => (
          <li key={item.id} className="min-w-0 *:w-full!">
            <TimelineCard item={item} />
          </li>
        ))}
      </ul>
    </section>
  );
}

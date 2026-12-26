import { Fragment, useRef, useState } from "react";

import { FramedImage } from "#/layout";

import { useFadeX } from "../../../timeline/scroll/useScrollFade";
import { ImageZoom } from "./ImageZoom";

import type { Media } from "#/api/schemas/shared";

/** Thumbnails in a horizontal scroller; clicking one enlarges it over the panel. */
export function Gallery({ media }: { media: Media[] }) {
  const [zoomedIndex, setZoomedIndex] = useState<number | null>(null);
  const scrollerRef = useRef<HTMLUListElement>(null);
  const edges = useFadeX(scrollerRef);

  return (
    <Fragment>
      <ul
        ref={scrollerRef}
        data-start={edges.start ? "" : undefined}
        data-end={edges.end ? "" : undefined}
        className="fade-x -mx-1 flex items-center gap-3 overflow-x-auto overscroll-x-contain hide-scrollbar p-2"
      >
        {media.map((m, i) => (
          <li key={m.image} className="w-28 shrink-0 snap-start">
            <button
              type="button"
              onClick={() => setZoomedIndex(i)}
              aria-label={m.caption ? `Enlarge: ${m.caption}` : "Enlarge image"}
              className="group block cursor-zoom-in overflow-hidden rounded-xl border border-aura outline-none transition-shadow duration-300 hover:shadow-aura focus-visible:ring-2 focus-visible:ring-(--aura)/60"
            >
              <FramedImage src={m.image} alt={m.caption} framed={false} rounded />
            </button>
          </li>
        ))}
      </ul>
      {zoomedIndex !== null && (
        <ImageZoom
          media={media}
          index={zoomedIndex}
          onIndexChange={setZoomedIndex}
          onClose={() => setZoomedIndex(null)}
        />
      )}
    </Fragment>
  );
}

import { Fragment, useState } from "react";

import { FramedImage } from "#/layout";

import { ImageZoom } from "./ImageZoom";

import type { Media } from "#/api/schemas/shared";

/** Thumbnails in a horizontal scroller; clicking one enlarges it over the panel. */
export function Gallery({ media }: { media: Media[] }) {
  const [zoomed, setZoomed] = useState<Media | null>(null);

  return (
    <Fragment>
      <ul className="-mx-1 flex snap-x gap-3 overflow-x-auto overscroll-x-contain px-1 pb-2">
        {media.map((m) => (
          <li key={m.image} className="w-28 shrink-0 snap-start">
            <button
              type="button"
              onClick={() => setZoomed(m)}
              aria-label={m.caption ? `Enlarge: ${m.caption}` : "Enlarge image"}
              className="group block cursor-zoom-in overflow-hidden rounded-xl border border-aura outline-none transition-shadow duration-300 hover:shadow-aura focus-visible:ring-2 focus-visible:ring-(--aura)/60"
            >
              <FramedImage src={m.image} alt={m.caption} framed={false} rounded />
            </button>
          </li>
        ))}
      </ul>
      {zoomed && <ImageZoom media={zoomed} onClose={() => setZoomed(null)} />}
    </Fragment>
  );
}

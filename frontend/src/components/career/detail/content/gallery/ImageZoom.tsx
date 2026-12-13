import { focusWhileMounted } from "#/layout";

import type { Media } from "#/api/schemas/shared";

/** Enlarged image confined to the panel. Click or Esc closes only this layer. */
export function ImageZoom({ media, onClose }: { media: Media; onClose: () => void }) {
  return (
    <button
      type="button"
      ref={focusWhileMounted}
      aria-label="Close image preview"
      onClick={onClose}
      onKeyDown={(e) => {
        if (e.key !== "Escape") return;
        e.stopPropagation();
        onClose();
      }}
      className="absolute inset-0 z-20 flex cursor-zoom-out flex-col items-center justify-center gap-3 bg-space-dark/90 p-4 sm:p-8 short:p-6"
    >
      <img
        src={media.image}
        alt={media.caption}
        className="min-h-0 w-full flex-1 rounded-lg object-contain"
      />
      {media.caption && <span className="max-w-prose text-sm text-gold/80">{media.caption}</span>}
    </button>
  );
}

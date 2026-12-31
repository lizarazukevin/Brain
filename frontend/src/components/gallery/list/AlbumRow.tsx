import { Link } from "@tanstack/react-router";

import { FramedImage } from "#/layout";
import { CELL, WIDE_ONLY } from "#/layout/table/cells";
import { formatRelativeDate } from "#/lib/dates";

import { COLUMNS } from "./columns";

import type { Album } from "#/api/schemas/gallery";
import type { Ref } from "react";

type AlbumRowProps = {
  album: Album;
  index: number;
  active: boolean;
  onActivate: () => void;
  ref: Ref<HTMLAnchorElement>;
};

export function AlbumRow({ album, index, active, onActivate, ref }: AlbumRowProps) {
  const size = `${album.photo_count} img`;
  const started = formatRelativeDate(album.started_at);

  return (
    <Link
      ref={ref}
      to="/gallery/$album"
      params={{ album: album.slug }}
      aria-current={active || undefined}
      onFocus={onActivate}
      onMouseMove={(event) => event.currentTarget.focus({ preventScroll: true })}
      className={`${COLUMNS} relative h-full items-center text-sm outline-none focus-visible:bg-offwhite/5`}
    >
      {active && <span aria-hidden className="absolute inset-y-0 left-0 w-0.75 bg-llama" />}
      <span className="px-2 pl-4 text-gold/70">{index}</span>

      <span className={`${CELL} flex min-w-0 items-center gap-3`}>
        <FramedImage
          src={album.cover}
          alt=""
          framed={false}
          rounded
          className="size-10 shrink-0 short:size-8"
        />
        <span className="min-w-0">
          <span title={album.title} className="block truncate font-bold text-offwhite">
            {album.title}
          </span>
          <span className="block truncate text-xs text-gold/60 sm:hidden short:hidden">
            {size} · {started}
          </span>
        </span>
      </span>

      <span className={`${CELL} ${WIDE_ONLY} text-gold/60`}>{size}</span>
      <time dateTime={album.started_at} className={`${CELL} ${WIDE_ONLY} truncate text-gold/70`}>
        {started}
      </time>
    </Link>
  );
}

import { useMatch } from "@tanstack/react-router";

import { useListCursor } from "#/hooks/useListCursor";
import { SessionDivider } from "#/layout";
import { CELL, LINE, WIDE_ONLY } from "#/layout/table/cells";

import { AlbumRow } from "./AlbumRow";
import { COLUMNS, ROW_HEIGHT } from "./columns";

import type { Album } from "#/api/schemas/gallery";

export function AlbumList({ albums }: { albums: Album[] }) {
  const albumOpen = Boolean(useMatch({ from: "/gallery/$album", shouldThrow: false }));
  const { cursor, setCursor, rows } = useListCursor(albums.length, !albumOpen);

  return (
    <div className={`flex min-h-0 min-w-0 flex-1 flex-col ${ROW_HEIGHT}`}>
      <SessionDivider dashed />
      <div aria-hidden className={`${COLUMNS} py-2 text-sm font-bold text-llama short:py-1`}>
        <span className="px-2 pl-4">#</span>
        <span className={CELL}>album</span>
        <span className={`${CELL} ${WIDE_ONLY}`}>size</span>
        <span className={`${CELL} ${WIDE_ONLY}`}>started</span>
      </div>
      <SessionDivider dashed />

      <div className="relative min-h-0 flex-1">
        <div aria-hidden className={`${COLUMNS} absolute inset-0`}>
          <span />
          <span className={LINE} />
          <span className={`${LINE} ${WIDE_ONLY}`} />
          <span className={`${LINE} ${WIDE_ONLY}`} />
        </div>

        <ul className="hide-scrollbar relative h-[round(down,100%,var(--row))] snap-y snap-mandatory overflow-y-auto overscroll-contain">
          {albums.map((album, index) => (
            <li
              key={album.slug}
              className="h-(--row) snap-start border-b border-dashed border-space-border/60"
            >
              <AlbumRow
                ref={(node) => {
                  rows.current[index] = node;
                }}
                album={album}
                index={index}
                active={index === cursor}
                onActivate={() => setCursor(index)}
              />
            </li>
          ))}
        </ul>
      </div>
      <SessionDivider dashed />
    </div>
  );
}

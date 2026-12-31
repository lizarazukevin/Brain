import { useMatch } from "@tanstack/react-router";

import { useListCursor } from "#/hooks/useListCursor";
import { SessionDivider } from "#/layout";
import { CELL, LINE, WIDE_ONLY } from "#/layout/table/cells";
import { yearOf } from "#/lib/dates";

import { AlbumRow } from "./AlbumRow";
import { COLUMNS, GROUP, ROW_HEIGHT } from "./columns";

import type { Album } from "#/api/schemas/gallery";

export function AlbumList({ albums }: { albums: Album[] }) {
  const albumOpen = Boolean(useMatch({ from: "/gallery/$album", shouldThrow: false }));
  const { cursor, setCursor, rows } = useListCursor(albums.length, !albumOpen);

  const years = [...Map.groupBy(albums, (album) => yearOf(album.started_at))];
  return (
    <div className={`flex min-h-0 min-w-0 flex-1 flex-col ${ROW_HEIGHT}`}>
      <SessionDivider dashed />
      <div aria-hidden className={`${GROUP} py-2 text-sm font-bold text-llama short:py-1`}>
        <span className="px-2">year</span>
        <div className={COLUMNS}>
          <span className={CELL}>album</span>
          <span className={`${CELL} ${WIDE_ONLY}`}>size</span>
          <span className={`${CELL} ${WIDE_ONLY}`}>started</span>
        </div>
      </div>
      <SessionDivider dashed />

      <div className="relative min-h-0 flex-1">
        <div aria-hidden className={`${GROUP} absolute inset-0`}>
          <span />
          <div className={`${COLUMNS} h-full`}>
            <span className={LINE} />
            <span className={`${LINE} ${WIDE_ONLY}`} />
            <span className={`${LINE} ${WIDE_ONLY}`} />
          </div>
        </div>

        <div className="hide-scrollbar relative h-full overflow-y-auto overscroll-contain">
          {years.map(([year, group]) => (
            <section key={year} aria-labelledby={`year-${year}`} className={GROUP}>
              <h2
                id={`year-${year}`}
                className="sticky top-0 self-start whitespace-nowrap px-2 py-2 text-xs text-gold/80"
              >
                {`// ${year} >`}
              </h2>
              <ul>
                {group.map((album) => {
                  // Position in the whole list, which the keyboard cursor moves through.
                  const index = albums.indexOf(album);
                  return (
                    <li
                      key={album.slug}
                      className="h-(--row) border-b border-dashed border-space-border/60"
                    >
                      <AlbumRow
                        ref={(node) => {
                          rows.current[index] = node;
                        }}
                        album={album}
                        active={index === cursor}
                        onActivate={() => setCursor(index)}
                      />
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
      </div>
      <SessionDivider dashed />
    </div>
  );
}

import { useAlbums } from "#/hooks/usePortfolio";
import { EmptyState, PageFrame, PageHeader } from "#/layout";

import { AlbumList } from "./list/AlbumList";

export function Gallery() {
  const { data: albums } = useAlbums();

  return (
    <div className="flex min-h-0 flex-1 flex-col font-mono">
      <PageHeader eyebrow="SYSTEM.CAPTURE.LOG" title="Gallery" />

      {albums.length ? (
        <PageFrame>
          <AlbumList albums={albums} />
        </PageFrame>
      ) : (
        <EmptyState className="flex-1" message="No albums yet." />
      )}
    </div>
  );
}

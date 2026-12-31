import { useAlbums } from "#/hooks/usePortfolio";
import { EmptyState, PageFrame, PageHeader, StatsLayout } from "#/layout";

import { AlbumList } from "./list/AlbumList";

export function Gallery() {
  const { data: albums } = useAlbums();
  const stats = [
    { label: "albums", value: albums.length },
    { label: "photos", value: albums.reduce((sum, album) => sum + album.photo_count, 0) },
  ];

  return (
    <div className="flex min-h-0 flex-1 flex-col font-mono">
      <PageHeader
        eyebrow="SYSTEM.CAPTURE.LOG"
        title="Gallery"
        aside={<StatsLayout stats={stats} />}
      />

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

import { createFileRoute } from "@tanstack/react-router";

import { SlideOverPanel } from "#/layout";

export const Route = createFileRoute("/gallery/$album")({
  component: AlbumPage,
});

function AlbumPage() {
  const { album } = Route.useParams();
  return <SlideOverPanel label={album}>{null}</SlideOverPanel>;
}

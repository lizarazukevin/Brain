import { createFileRoute, Outlet, useMatch } from "@tanstack/react-router";
import { Fragment } from "react";

import { Gallery } from "#/components/gallery/Gallery";
import { albumsQueryOptions } from "#/hooks/usePortfolio";

export const Route = createFileRoute("/gallery")({
  loader: ({ context: { queryClient } }) =>
    queryClient.query({ ...albumsQueryOptions(), staleTime: "static" }),
  component: GalleryLayout,
});

function GalleryLayout() {
  const albumOpen = Boolean(useMatch({ from: "/gallery/$album", shouldThrow: false }));

  return (
    <Fragment>
      <div
        className="career-dim absolute inset-0 flex flex-col p-4 sm:p-8 short:p-6"
        inert={albumOpen}
      >
        <Gallery />
      </div>
      <Outlet />
    </Fragment>
  );
}

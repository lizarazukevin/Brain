import { createFileRoute, Outlet, useMatch } from "@tanstack/react-router";
import { Fragment } from "react";

import { Blog } from "#/components/blog";
import { blogQueryOptions } from "#/hooks/usePortfolio";
import { getBlogPreferences } from "#/preferences/blog";

export const Route = createFileRoute("/blog")({
  loader: async ({ context: { queryClient } }) => {
    const [preferences] = await Promise.all([
      getBlogPreferences(),
      queryClient.query({ ...blogQueryOptions(), staleTime: "static" }),
    ]);
    return { preferences };
  },
  component: BlogLayout,
});

function BlogLayout() {
  const { preferences } = Route.useLoaderData();

  const detailOpen = Boolean(useMatch({ from: "/blog/$slug", shouldThrow: false }));

  return (
    <Fragment>
      <div
        className="career-dim absolute inset-0 flex flex-col p-4 sm:p-8 short:p-6"
        inert={detailOpen}
      >
        <Blog initialSortOrder={preferences.sort} />
      </div>
      <Outlet />
    </Fragment>
  );
}

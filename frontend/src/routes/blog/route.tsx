import { createFileRoute } from "@tanstack/react-router";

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

  return <Blog initialSortOrder={preferences.sort} />;
}

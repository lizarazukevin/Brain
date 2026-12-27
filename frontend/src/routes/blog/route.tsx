import { createFileRoute } from "@tanstack/react-router";

import { Blog } from "#/components/blog";
import { blogQueryOptions } from "#/hooks/usePortfolio";

export const Route = createFileRoute("/blog")({
  loader: ({ context: { queryClient } }) =>
    queryClient.query({
      ...blogQueryOptions(),
      staleTime: "static",
    }),
  component: Blog,
});

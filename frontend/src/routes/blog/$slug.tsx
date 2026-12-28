import { createFileRoute, notFound } from "@tanstack/react-router";

import { useBlogPosts } from "#/components/blog/data/useBlogPosts";
import { BlogDetail } from "#/components/blog/detail";
import { PanelError, PanelNotFound } from "#/components/error";

export const Route = createFileRoute("/blog/$slug")({
  component: BlogDetailPage,
  notFoundComponent: PanelNotFound,
  errorComponent: PanelError,
});

function BlogDetailPage() {
  const { slug } = Route.useParams();
  const post = useBlogPosts().find((p) => p.slug === slug);
  if (!post) throw notFound();
  return <BlogDetail post={post} />;
}

import { useMemo } from "react";

import { EmptyState, PageHeader, StatsLayout } from "#/layout";

import { blogStats } from "./data/stats";
import { useBlogPosts } from "./data/useBlogPosts";
import { BlogList } from "./list/BlogList";

export function Blog() {
  const posts = useBlogPosts();
  const stats = useMemo(() => blogStats(posts), [posts]);

  return (
    <div className="flex min-h-0 flex-1 flex-col font-mono">
      <PageHeader
        eyebrow="SYSTEM.TRANSMISSION.LOG"
        title="Blog"
        aside={<StatsLayout stats={stats} />}
      />

      {posts.length ? (
        <BlogList posts={posts} />
      ) : (
        <EmptyState className="flex-1" message="No posts yet." />
      )}
    </div>
  );
}

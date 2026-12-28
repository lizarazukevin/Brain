import { useMemo } from "react";

import { PageHeader, StatsLayout, EmptyState, PageFrame } from "#/layout";
import { usePreference } from "#/preferences";
import { BLOG_PREF_COOKIES } from "#/preferences/blog";

import { BlogControls } from "./controls";
import { blogStats } from "./data/stats";
import { useBlogPosts } from "./data/useBlogPosts";
import { BlogList } from "./list/BlogList";

import type { SortOrder } from "#/preferences/sortOrder";

export function Blog({ initialSortOrder }: { initialSortOrder: SortOrder }) {
  const posts = useBlogPosts();
  const [sortOrder, setSortOrder] = usePreference(BLOG_PREF_COOKIES.sort, initialSortOrder);
  const newestFirst = sortOrder === "newest";

  const stats = useMemo(() => blogStats(posts), [posts]);
  const sorted = useMemo(() => (newestFirst ? posts : [...posts].reverse()), [posts, newestFirst]);

  const controls = (
    <BlogControls
      newestFirst={newestFirst}
      onSortToggle={() => setSortOrder(newestFirst ? "oldest" : "newest")}
    />
  );

  return (
    <div className="flex min-h-0 flex-1 flex-col font-mono">
      <PageHeader
        eyebrow="SYSTEM.TRANSMISSION.LOG"
        title="Blog"
        aside={<StatsLayout stats={stats} />}
      />

      {posts.length ? (
        <PageFrame controls={controls}>
          <BlogList key={String(newestFirst)} posts={sorted} />
        </PageFrame>
      ) : (
        <EmptyState className="flex-1" message="No posts yet." />
      )}
    </div>
  );
}

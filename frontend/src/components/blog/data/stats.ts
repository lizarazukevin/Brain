import { formatRelativeDate } from "#/lib/dates";

import { formatCount } from "./format";

import type { Stat } from "#/layout";
import type { BlogPost } from "./posts";

export function blogStats(posts: readonly BlogPost[]): Stat[] {
  const words = posts.reduce((total, post) => total + post.words, 0);

  return [
    { label: "Posts", value: posts.length },
    { label: "Words", value: formatCount(words) },
    { label: "Last post", value: posts[0] ? formatRelativeDate(posts[0].created_at) : "n/a" },
  ];
}

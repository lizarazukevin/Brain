import { formatRelativeDate } from "#/lib/dates";

import { formatCount } from "./format";

import type { Stat } from "#/layout";
import type { BlogPost } from "./types";

export function blogStats(posts: readonly BlogPost[]): Stat[] {
  const words = posts.reduce((total, post) => total + post.words, 0);

  const latest = posts
    .map((post) => post.createdAt)
    .sort()
    .at(-1);

  return [
    { label: "Posts", value: posts.length },
    { label: "Words", value: formatCount(words) },
    { label: "Last post", value: latest ? formatRelativeDate(latest) : "n/a" },
  ];
}

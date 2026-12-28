import type { Blog } from "#/api/schemas/blog";

export type BlogPost = Pick<Blog, "id" | "slug" | "title" | "created_at" | "content"> & {
  words: number;
};

/** Public posts, newest first. ISO dates sort correctly as strings. */
export function toPosts(blogs: Blog[]): BlogPost[] {
  return blogs
    .filter(({ status }) => status === "active" || status === "completed")
    .map(({ id, slug, title, created_at, content }) => ({
      id,
      slug,
      title,
      content,
      created_at,
      words: content.split(/\s+/).filter(Boolean).length,
    }))
    .sort((a, b) => b.created_at.localeCompare(a.created_at));
}

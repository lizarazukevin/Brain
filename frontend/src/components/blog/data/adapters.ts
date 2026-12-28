import type { Publishable } from "#/api/schemas";
import type { Blog } from "#/api/schemas/blog";
import type { BlogPost } from "./types";

const sharedFields = (x: Publishable): Publishable => ({
  url: x.url,
  slug: x.slug,
  status: x.status,
});

const wordCount = (text: string) => text.split(/\s+/).filter(Boolean).length;

export function adaptBlog(blog: Blog): BlogPost {
  return {
    ...sharedFields(blog),
    id: `blog-${blog.id}`,
    title: blog.title,
    createdAt: blog.created_at,
    content: blog.content,
    words: wordCount(blog.content),
  };
}

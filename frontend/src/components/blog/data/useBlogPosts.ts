import { useMemo } from "react";

import { useBlogs } from "#/hooks/usePortfolio";

import { adaptBlog } from "./adapters";

export function useBlogPosts() {
  const { data: blogs } = useBlogs();

  return useMemo(() => (blogs ?? []).map(adaptBlog), [blogs]);
}

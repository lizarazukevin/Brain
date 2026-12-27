import { useSuspenseQuery } from "@tanstack/react-query";
import { useMemo } from "react";

import { blogQueryOptions } from "#/hooks/usePortfolio";

import { toPosts } from "./posts";

export function useBlogPosts() {
  const { data: blogs } = useSuspenseQuery(blogQueryOptions());

  return useMemo(() => toPosts(blogs), [blogs]);
}

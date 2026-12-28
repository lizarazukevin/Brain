import { parseSortOrder } from "../sortOrder";

export const BLOG_PREF_COOKIES = { sort: "blog-sort" } as const;

export const BLOG_PREF_PARSERS = { sort: parseSortOrder };

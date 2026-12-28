import { oneOf } from "./oneOf";

export type SortOrder = "newest" | "oldest";

export const parseSortOrder = oneOf<SortOrder>(["newest", "oldest"], "newest");

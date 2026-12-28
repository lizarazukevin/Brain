import type { Publishable } from "#/api/schemas";

export interface BlogPost extends Publishable {
  id: string;
  title: string;
  createdAt: string;
  content: string;
  words: number;
}

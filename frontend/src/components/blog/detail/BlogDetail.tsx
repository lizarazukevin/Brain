import { Markdown, ShareButton } from "#/components/ui";
import { EscLink, PageHeader, SlideOverPanel, StatsLayout } from "#/layout";
import { formatDate } from "#/lib/dates";

import { formatCount } from "../data/format";
import { readingMinutes } from "../data/readingTime";

import type { BlogPost } from "../data/types";

export function BlogDetail({ post }: { post: BlogPost }) {
  const stats = [
    { label: "Read", value: `${readingMinutes(post.words)} min` },
    { label: "Size", value: `${formatCount(post.words)} w` },
  ];

  return (
    <SlideOverPanel label={post.title}>
      <div className="flex min-h-0 flex-1 flex-col font-mono short:overflow-y-auto">
        <PageHeader
          inset
          eyebrow="SYSTEM.TRANSMISSION.LOG > ENTRY.md"
          title={post.title}
          action={
            <div className="flex items-center gap-3">
              <ShareButton href={`/blog/${post.slug}`} label="Copy link to post" variant="text" />
              <EscLink />
            </div>
          }
          aside={<StatsLayout stats={stats} detail />}
        />
        <div className="min-h-0 flex-1 overflow-y-auto px-page py-8 short:flex-none short:overflow-visible short:py-4">
          <article className="mx-auto max-w-3xl">
            <time dateTime={post.createdAt} className="mb-8 block text-right text-sm text-gold/80">
              {formatDate(post.createdAt)}
            </time>
            <Markdown>{post.content}</Markdown>
          </article>
        </div>
      </div>
    </SlideOverPanel>
  );
}

import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";

import { CELL, WIDE_ONLY } from "#/layout/table/cells";
import { formatRelativeDate } from "#/lib/dates";

import { formatCount } from "../data/format";
import { COLUMNS } from "./columns";

import type { BlogPost } from "../data/types";
import type { Ref } from "react";

type BlogRowProps = {
  post: BlogPost;
  index: number;
  active: boolean;
  onActivate: () => void;
  ref: Ref<HTMLAnchorElement>;
};

export function BlogRow({ post, index, active, onActivate, ref }: BlogRowProps) {
  const size = `${formatCount(post.words)} w`;
  const date = formatRelativeDate(post.createdAt);

  return (
    <Link
      ref={ref}
      to="/blog/$slug"
      params={{ slug: post.slug }}
      aria-current={active || undefined}
      onFocus={onActivate}
      onMouseMove={(event) => event.currentTarget.focus({ preventScroll: true })}
      className={`group ${COLUMNS} h-full cursor-pointer items-center text-left text-sm outline-none [-webkit-tap-highlight-color:transparent] active:translate-y-px`}
    >
      <span className="flex gap-2 px-2">
        <span
          aria-hidden
          className={`invisible text-llama max-sm:group-focus-visible:visible short:group-focus-visible:visible ${active ? "sm:visible short:invisible" : ""}`}
        >
          <ChevronRight size={20} />
        </span>
        <span className="text-gold/70">{index}</span>
      </span>

      <span className={`${CELL} min-w-0`}>
        <span title={post.title} className="block truncate font-bold text-offwhite">
          {post.title}
        </span>
        <span className="block truncate text-xs text-gold/60 sm:hidden short:hidden">
          {size} · {date}
        </span>
      </span>

      <span className={`${CELL} ${WIDE_ONLY} text-gold/60`}>{size}</span>
      <time dateTime={post.createdAt} className={`${CELL} ${WIDE_ONLY} truncate text-gold/70`}>
        {date}
      </time>
    </Link>
  );
}

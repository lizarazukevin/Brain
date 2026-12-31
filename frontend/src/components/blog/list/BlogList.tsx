import { useMatch } from "@tanstack/react-router";

import { useListCursor } from "#/hooks/useListCursor";
import { SessionDivider } from "#/layout";
import { CELL, WIDE_ONLY } from "#/layout/table/cells";

import { BlogRow } from "./BlogRow";
import { COLUMNS, ROW_HEIGHT } from "./columns";

import type { BlogPost } from "#/components/blog/data/types";

const LINE = "border-l border-dashed border-space-border/60";

export function BlogList({ posts }: { posts: BlogPost[] }) {
  const blogOpen = Boolean(useMatch({ from: "/blog/$slug", shouldThrow: false }));
  const { cursor, setCursor, rows } = useListCursor(posts.length, !blogOpen);

  return (
    <div className={`flex min-h-0 min-w-0 flex-1 flex-col ${ROW_HEIGHT}`}>
      <SessionDivider dashed />
      <div aria-hidden className={`${COLUMNS} py-2 text-sm font-bold text-llama short:py-1`}>
        <span className="px-2 pl-9">#</span>
        <span className={CELL}>title</span>
        <span className={`${CELL} ${WIDE_ONLY}`}>size</span>
        <span className={`${CELL} ${WIDE_ONLY}`}>published</span>
      </div>
      <SessionDivider dashed />

      {/* The frame stays put: column lines and bottom edge never scroll */}
      <div className="relative min-h-0 flex-1">
        <div aria-hidden className={`${COLUMNS} absolute inset-0`}>
          <span />
          <span className={LINE} />
          <span className={`${LINE} ${WIDE_ONLY}`} />
          <span className={`${LINE} ${WIDE_ONLY}`} />
        </div>

        <ul className="hide-scrollbar relative h-[round(down,100%,var(--row))] snap-y snap-mandatory overflow-y-auto overscroll-contain">
          {posts.map((post, index) => (
            <li
              key={post.id}
              className="h-(--row) snap-start border-b border-dashed border-space-border/60"
            >
              <BlogRow
                ref={(node) => {
                  rows.current[index] = node;
                }}
                post={post}
                index={index}
                active={index === cursor}
                onActivate={() => setCursor(index)}
              />
            </li>
          ))}
        </ul>
      </div>
      <SessionDivider dashed />
    </div>
  );
}

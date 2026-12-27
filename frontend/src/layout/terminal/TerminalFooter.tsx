import { useMatch } from "@tanstack/react-router";
import { Fragment } from "react";

import { KeyHints } from "#/components/blog/list/KeyHints";
import { ColorKey } from "#/components/career/timeline/ColorKey";
import { useStats } from "#/hooks/usePortfolio";

import { WarpLink } from "./WarpLink";

export function TerminalFooter() {
  const { data: stats } = useStats();
  const repos = stats?.github?.repos;
  const prs = stats?.github?.prs;
  const articles = stats?.medium?.articles;

  const onCareer = Boolean(useMatch({ from: "/career", shouldThrow: false }));
  const onBlog = Boolean(useMatch({ from: "/blog", shouldThrow: false }));

  return (
    <div className="flex items-center justify-between bg-space-light/50 border-t border-space-border font-mono text-[11px] sm:text-xs text-gold/80 short:order-first short:w-28 short:shrink-0 short:flex-col short:flex-nowrap short:items-stretch short:justify-start short:border-t-0 short:border-r">
      <div className="hidden sm:flex short:hidden flex-wrap items-center gap-x-4 gap-y-1 px-6 py-2 w-full sm:w-auto">
        {onCareer ? (
          <ColorKey />
        ) : onBlog ? (
          <KeyHints />
        ) : (
          <Fragment>
            <span className="whitespace-nowrap">
              REPOS: <span className="text-offwhite">{repos ?? "--"}</span>
            </span>
            <span className="whitespace-nowrap">
              PRS: <span className="text-offwhite">{prs ?? "--"}</span>
            </span>
            <span className="whitespace-nowrap">
              ARTICLES: <span className="text-offwhite">{articles ?? "--"}</span>
            </span>
          </Fragment>
        )}
      </div>

      <nav className="flex shrink-0 w-full sm:w-auto sm:self-stretch border-t sm:border-t-0 sm:border-l border-space-border short:h-full short:flex-col short:border-0">
        <WarpLink to="/" label="HOME" />
        <WarpLink to="/career" label="CAREER" />
        <WarpLink to="/blog" label="BLOG" />
        <WarpLink to="/gallery" label="GALLERY" />
      </nav>
    </div>
  );
}

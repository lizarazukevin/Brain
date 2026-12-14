import { ArrowDown, type LucideIcon, Code, FileText, Newspaper, Play, Globe } from "lucide-react";

import type { Link, TimelineItem } from "../../data/types";

type AssetListProps = Pick<TimelineItem, "links" | "files">;

const NEW_TAB = { target: "_blank", rel: "noreferrer" } as const;

const LINK_ICONS: Record<Link["kind"], LucideIcon> = {
  repo: Code,
  paper: FileText,
  article: Newspaper,
  demo: Play,
  other: Globe,
};

/** External links, then downloadable files. */
export function AssetList({ links, files }: AssetListProps) {
  return (
    <ul className="flex flex-col items-start gap-2 text-sm">
      {links.map((l) => {
        const Icon = LINK_ICONS[l.kind];

        return (
          <li key={l.url} className="text-llama transition-colors hover:text-offwhite">
            <a href={l.url} {...NEW_TAB}>
              &gt;{" "}
              <span className="inline-flex items-center">
                [<Icon className="size-3.5" />]
              </span>{" "}
              {l.title}
            </a>
          </li>
        );
      })}
      {files.map((f) => (
        <li key={f.file} className="text-llama transition-colors hover:text-offwhite">
          <a href={f.file} {...NEW_TAB}>
            &gt;{" "}
            <span className="inline-flex items-center">
              [<ArrowDown className="size-3.5" />]
            </span>{" "}
            {f.title}
          </a>
        </li>
      ))}
    </ul>
  );
}

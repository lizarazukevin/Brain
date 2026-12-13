import { ArrowUpRight, ArrowDown } from "lucide-react";

import type { TimelineItem } from "../../data/types";

type AssetListProps = Pick<TimelineItem, "links" | "files">;

const NEW_TAB = { target: "_blank", rel: "noreferrer" } as const;

/** External links, then downloadable files. */
export function AssetList({ links, files }: AssetListProps) {
  return (
    <ul className="flex flex-col items-start gap-2 text-sm">
      {links.map((l) => (
        <li key={l.url} className="text-llama transition-colors hover:text-offwhite">
          <a href={l.url} {...NEW_TAB}>
            &gt;{" "}
            <span className="inline-flex items-center">
              [<ArrowUpRight className="size-3.5" />]
            </span>{" "}
            {l.title}{" "}
            <span className="text-[10px] tracking-widest text-gold/50 uppercase">{l.kind}</span>
          </a>
        </li>
      ))}
      {files.map((f) => (
        <li key={f.file} className="text-llama transition-colors hover:text-offwhite">
          <a href={f.file} {...NEW_TAB}>
            &gt;{" "}
            <span className="inline-flex items-center">
              [<ArrowDown className="size-3.5" />]
            </span>{" "}
            {f.title}{" "}
            <span className="text-[10px] tracking-widest text-gold/50 uppercase">{"File"}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

import { type LucideIcon, Code, FileText, Newspaper, Play, Globe, Download } from "lucide-react";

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

const RANK: Record<Link["kind"] | "download", number> = {
  repo: 0,
  demo: 1,
  other: 2,
  article: 3,
  paper: 4,
  download: 5,
};

type Asset = { key: string; href: string; title: string; Icon: LucideIcon; rank: number };

/** External links, then downloadable files. */
export function AssetList({ links, files }: AssetListProps) {
  const assets: Asset[] = [
    ...links.map((l) => ({
      key: `link:${l.url}`,
      href: l.url,
      title: l.title,
      Icon: LINK_ICONS[l.kind],
      rank: RANK[l.kind],
    })),
    ...files.map((f) => ({
      key: `file:${f.file}`,
      href: f.file,
      title: f.title,
      Icon: Download,
      rank: RANK.download,
    })),
  ].sort((a, b) => a.rank - b.rank);

  return (
    <ul className="flex flex-col items-start gap-2 text-sm">
      {assets.map(({ key, href, title, Icon }) => (
        <li
          key={key}
          className="text-(--aura,var(--color-llama)) transition-colors hover:text-[color-mix(in_srgb,var(--aura,var(--color-llama))_50%,gray)]"
        >
          <a href={href} {...NEW_TAB}>
            &gt;{" "}
            <span className="inline-flex items-center">
              [<Icon className="size-3.5" />]
            </span>{" "}
            {title}
          </a>
        </li>
      ))}
    </ul>
  );
}

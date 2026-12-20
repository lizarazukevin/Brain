import { Pill } from "#/components/ui";
import { Session, SessionStack } from "#/layout";

import { formatNumericRange } from "../../data/dates";
import { getTypePill } from "../../data/typePill";
import { CompanyLogo } from "../../logo";
import { AssetList } from "./AssetList";
import { DetailList, type DetailRow } from "./DetailList";

import type { TimelineItem } from "../../data/types";

const STATUS_TONE: Record<TimelineItem["status"], string> = {
  active: "border-emerald-400/40 bg-emerald-400/10 text-emerald-400",
  pending: "border-gold/40 bg-gold/10 text-gold",
  completed: "border-space-border text-gold/60",
  inactive: "border-space-border text-offwhite/40",
  draft: "border-dashed border-space-border text-offwhite/40",
};

function metadataRows(item: TimelineItem): DetailRow[] {
  return [
    ...(item.subtitle ? [{ label: "Company", value: item.subtitle }] : []),
    ...(item.location ? [{ label: "Location", value: item.location }] : []),
    { label: "Dates", value: formatNumericRange(item.startDate, item.endDate) },
    ...(item.details ?? []),
    {
      label: "Type",
      value: (
        <div className="w-fit">
          <Pill>{getTypePill(item).title}</Pill>
        </div>
      ),
    },
    {
      label: "Status",
      value: (
        <div className="w-fit">
          <Pill tone={STATUS_TONE[item.status]}>{item.status}</Pill>
        </div>
      ),
    },
  ];
}

/** Left column: metadata, then assets. */
export function MetaPane({ item }: { item: TimelineItem }) {
  const hasAssets = item.links.length > 0 || item.files.length > 0;
  const logo = <CompanyLogo item={item} size="lg" />;

  return (
    <aside className="flex flex-col border-b border-space-border/60 md:min-h-0 md:overflow-y-auto md:border-r">
      <SessionStack dividerPercent={95}>
        <Session inset title="METADATA">
          {item.url ? (
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mx-auto block w-fit"
            >
              {logo}
            </a>
          ) : (
            logo
          )}
          <DetailList rows={metadataRows(item)} className="items-start gap-y-2" />
        </Session>

        {hasAssets && (
          <Session inset title="ASSETS">
            <AssetList links={item.links} files={item.files} />
          </Session>
        )}
      </SessionStack>
    </aside>
  );
}

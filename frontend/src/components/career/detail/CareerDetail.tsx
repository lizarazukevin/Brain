import { Fragment } from "react";

import { PageHeader, EscLink, SessionDivider, SlideOverPanel, StatsLayout } from "#/layout";

import { detailStats } from "../data/stats";
import { CareerShareButton } from "../share";
import { ContentPane } from "./content";
import { MetaPane } from "./meta";

import type { TimelineItem } from "../data/types";

export function CareerDetail({ item }: { item: TimelineItem }) {
  return (
    <SlideOverPanel label={item.title} color={item.glowColor}>
      <PageHeader
        inset
        eyebrow={
          <Fragment>
            {"SYSTEM.SERVICE.LOG > "}
            <span className="uppercase">{item.type}</span>
            {".md"}
          </Fragment>
        }
        title={item.title}
        action={
          <div className="flex items-center gap-3">
            <CareerShareButton item={item} variant="text" />
            <EscLink />
          </div>
        }
        aside={<StatsLayout stats={detailStats(item)} detail />}
      />
      <div className="flex-1 overflow-y-auto">
        <div className="grid md:h-full md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:grid-rows-[minmax(0,1fr)]">
          <MetaPane item={item} />
          <SessionDivider percent={95} className="md:hidden" />
          <ContentPane item={item} />
        </div>
      </div>
    </SlideOverPanel>
  );
}

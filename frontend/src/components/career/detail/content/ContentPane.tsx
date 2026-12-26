import { Pill, Markdown } from "#/components/ui";
import { Session, SessionStack } from "#/layout";

import { Gallery } from "./gallery/Gallery";

import type { TimelineItem } from "../../data/types";

/** Right column: objective, skills, description, gallery. */
export function ContentPane({ item }: { item: TimelineItem }) {
  return (
    <div className="min-w-0 md:min-h-0 md:overflow-y-auto">
      <SessionStack dividerPercent={95}>
        {item.summary && (
          <Session inset title="OBJECTIVE">
            <p className="text-sm leading-relaxed text-offwhite/85">{item.summary}</p>
          </Session>
        )}

        {item.skills.length > 0 && (
          <Session inset title="SKILLS">
            <ul className="flex flex-wrap gap-2">
              {item.skills.map((s) => (
                <li key={s.id}>
                  <Pill title={s.category}>{s.name}</Pill>
                </li>
              ))}
            </ul>
          </Session>
        )}

        {item.description && (
          <Session inset title="DESCRIPTION">
            <Markdown className="prose-sm">{item.description}</Markdown>
          </Session>
        )}

        {item.media.length > 0 && (
          <Session inset title="GALLERY">
            <Gallery media={item.media} />
          </Session>
        )}
      </SessionStack>
    </div>
  );
}

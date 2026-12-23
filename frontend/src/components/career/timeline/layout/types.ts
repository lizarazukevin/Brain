import type { YearGroup } from "../../data/yearGroup";
import type { ReactNode } from "react";

export type TimelineBodyProps = { years: YearGroup[] };
export type TimelineLayoutProps = TimelineBodyProps & { controls: ReactNode };

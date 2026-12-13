import { createFileRoute, notFound } from "@tanstack/react-router";

import { useTimelineItems } from "#/components/career/data/useTimelineItems";
import { CareerDetail } from "#/components/career/detail";
import { PanelError, PanelNotFound } from "#/components/error";

export const Route = createFileRoute("/career/$slug")({
  component: CareerDetailPage,
  notFoundComponent: PanelNotFound,
  errorComponent: PanelError,
});

function CareerDetailPage() {
  const { slug } = Route.useParams();
  const item = useTimelineItems().find((i) => i.slug === slug);
  if (!item) throw notFound();
  return <CareerDetail item={item} />;
}

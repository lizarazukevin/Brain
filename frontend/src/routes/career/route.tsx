import { Outlet, createFileRoute, useMatch } from "@tanstack/react-router";
import { Fragment } from "react";

import { Career } from "#/components/career";
import { PanelNotFound } from "#/components/error";
import {
  educationQueryOptions,
  projectsQueryOptions,
  workExperiencesQueryOptions,
} from "#/hooks/usePortfolio";
import { getCareerPreferences } from "#/preferences/career/functions";

export const Route = createFileRoute("/career")({
  loader: async ({ context: { queryClient } }) => {
    const [preferences] = await Promise.all([
      getCareerPreferences(),
      queryClient.query(workExperiencesQueryOptions()),
      queryClient.query(projectsQueryOptions()),
      queryClient.query(educationQueryOptions()),
    ]);
    return { preferences };
  },
  component: CareerLayout,
  staticData: { fill: true },
  notFoundComponent: PanelNotFound,
});

function CareerLayout() {
  const { preferences } = Route.useLoaderData();

  // guard against the timeline page being used while on a detail page
  const detailOpen = Boolean(useMatch({ from: "/career/$slug", shouldThrow: false }));

  return (
    <Fragment>
      <div
        className="career-dim absolute inset-0 flex flex-col p-4 sm:p-8 short:p-6"
        inert={detailOpen}
      >
        <Career
          initialViewMode={preferences.view}
          initialFilter={preferences.filter}
          initialSortOrder={preferences.sort}
        />
      </div>
      <Outlet />
    </Fragment>
  );
}

import { Outlet, createFileRoute, useMatch } from "@tanstack/react-router";
import { Fragment } from "react";

import { Career } from "#/components/career";
import { PanelNotFound } from "#/components/error";
import {
  educationQueryOptions,
  projectsQueryOptions,
  workExperiencesQueryOptions,
} from "#/hooks/usePortfolio";

export const Route = createFileRoute("/career")({
  loader: ({ context: { queryClient } }) => {
    return Promise.all([
      queryClient.query(workExperiencesQueryOptions()),
      queryClient.query(projectsQueryOptions()),
      queryClient.query(educationQueryOptions()),
    ]);
  },
  component: CareerLayout,
  staticData: { fill: true },
  notFoundComponent: PanelNotFound,
});

function CareerLayout() {
  const detailOpen = Boolean(useMatch({ from: "/career/$slug", shouldThrow: false }));

  return (
    <Fragment>
      <div
        className="career-dim absolute inset-0 flex flex-col p-4 sm:p-8 short:p-6"
        data-detail={detailOpen || undefined}
        inert={detailOpen}
      >
        <Career />
      </div>
      <Outlet />
    </Fragment>
  );
}

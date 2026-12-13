import { EscLink, SlideOverPanel } from "#/layout";

import { ErrorScreen } from "./ErrorScreen";
import { RouteErrorScreen } from "./RouteErrorScreen";

/** Every error component a route can use. Pick by where the error should render. */
import type { ErrorComponentProps } from "@tanstack/react-router";
import type { ReactNode } from "react";

/** For the root route only: no Terminal, in case the Terminal is what failed. */
export function RootError({ error }: ErrorComponentProps) {
  return (
    <main className="flex min-h-dvh flex-col">
      <RouteErrorScreen error={error} />
    </main>
  );
}

export function PageError({ error }: ErrorComponentProps) {
  return <RouteErrorScreen error={error} />;
}

export function PageNotFound() {
  return <ErrorScreen status={404} />;
}

function PanelFrame({ children }: { children: ReactNode }) {
  return (
    <SlideOverPanel label="Error">
      <div className="flex shrink-0 justify-end px-page pt-page text-xs">
        <EscLink />
      </div>
      <div className="flex min-h-0 flex-1 flex-col overflow-y-auto">{children}</div>
    </SlideOverPanel>
  );
}

export function PanelError({ error }: ErrorComponentProps) {
  return (
    <PanelFrame>
      <RouteErrorScreen error={error} />
    </PanelFrame>
  );
}

export function PanelNotFound() {
  return (
    <PanelFrame>
      <ErrorScreen status={404} />
    </PanelFrame>
  );
}

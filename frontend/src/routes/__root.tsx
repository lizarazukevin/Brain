import { TanStackDevtools } from "@tanstack/react-devtools";
import { useMatches } from "@tanstack/react-router";
import { HeadContent, Outlet, createRootRouteWithContext, Scripts } from "@tanstack/react-router";
import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools";
import { Fragment, type ReactNode } from "react";

import { RootError } from "#/components/error";
import { statsQueryOptions } from "#/hooks/usePortfolio";
import { Terminal, SpaceScene } from "#/layout";
import { SITE_NAME, SITE_DESCRIPTION } from "#/site";

import type { QueryClient } from "@tanstack/react-query";

import appCss from "../styles.css?url";

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1.0" },
      { name: "theme-color", content: "#2d3230" },
      { title: SITE_NAME },
      { name: "description", content: SITE_DESCRIPTION },
    ],
    links: [
      { rel: "icon", href: "/favicon.ico", sizes: "48x48" },
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg", sizes: "any" },
      { rel: "icon", type: "image/png", href: "/icon.png", sizes: "512x512" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
      { rel: "stylesheet", href: appCss },
    ],
  }),
  loader: ({ context: { queryClient } }) =>
    queryClient.query(statsQueryOptions()).catch(() => undefined),
  errorComponent: RootError,
  shellComponent: RootDocument,
  component: RootLayout,
});

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootLayout() {
  // Fill by default, errors included
  const fill = useMatches({
    select: (matches) =>
      matches.some((m) => m.status === "error" || m.status === "notFound") ||
      !matches.some((m) => m.staticData.fill === false),
  });

  return (
    <Fragment>
      <SpaceScene />
      <Terminal fill={fill}>
        <Outlet />
      </Terminal>
      <TanStackDevtools
        config={{
          position: "bottom-right",
        }}
        plugins={[
          {
            name: "TanStack Router",
            render: <TanStackRouterDevtoolsPanel />,
          },
        ]}
      />
    </Fragment>
  );
}

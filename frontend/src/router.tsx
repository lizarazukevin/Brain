import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { setupRouterSsrQueryIntegration } from "@tanstack/react-router-ssr-query";

import { PageNotFound, PageError } from "#/components/error";

import { routeTree } from "./routeTree.gen";

export function getRouter() {
  const queryClient = new QueryClient();
  const router = createRouter({
    routeTree,
    context: { queryClient },
    defaultPreload: "intent",
    defaultPreloadStaleTime: 0,
    defaultPendingMs: 0,
    defaultPendingMinMs: 300,
    defaultStructuralSharing: true,
    scrollRestoration: true,
    defaultErrorComponent: PageError,
    defaultNotFoundComponent: PageNotFound,
  });
  setupRouterSsrQueryIntegration({ router, queryClient });
  return router;
}

declare module "@tanstack/react-router" {
  /**
   * Registers this app's router type with TanStack Router, so that `Link`,
   * `useNavigate`, `useMatch` and other APIs are checked against our routes.
   * Type-only: it has no effect at runtime.
   */
  interface Register {
    router: ReturnType<typeof getRouter>;
  }

  /** Fixed, per-route settings, set with `staticData` in a route's options. */
  interface StaticDataRouteOption {
    fill?: boolean;
  }
}

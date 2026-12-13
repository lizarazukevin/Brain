import { createFileRoute } from "@tanstack/react-router";

import { Home } from "#/components/home";
import { profileQueryOptions } from "#/hooks/usePortfolio";

export const Route = createFileRoute("/")({
  component: Home,
  loader: ({ context: { queryClient } }) => queryClient.query(profileQueryOptions()),
});

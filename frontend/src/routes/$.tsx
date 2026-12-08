import { createFileRoute } from "@tanstack/react-router";
import { TerminalError } from "#/components/error/TerminalError";

// Catch-all: any URL that doesn't match gets an intentional error page.
export const Route = createFileRoute("/$")({
  component: NotFound,
});

function NotFound() {
  return <TerminalError status={404} />;
}

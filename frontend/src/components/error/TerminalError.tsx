import type { ComponentProps } from "react";
import type { ErrorComponentProps } from "@tanstack/react-router";
import { Terminal } from "#/components/terminal";
import { ErrorScreen } from "./ErrorScreen";

export function TerminalError(props: ComponentProps<typeof ErrorScreen>) {
  return (
    <Terminal fill>
      <ErrorScreen {...props} />
    </Terminal>
  );
}

export function RouteError({ error }: ErrorComponentProps) {
  return <TerminalError error={error} onRetry={() => window.location.reload()} />;
}

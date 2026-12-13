import { useQueryErrorResetBoundary } from "@tanstack/react-query";
import { useRouter } from "@tanstack/react-router";
import { useEffect } from "react";

import { ErrorScreen } from "./ErrorScreen";

function statusOf(error: unknown) {
  return typeof error === "object" &&
    error !== null &&
    "status" in error &&
    typeof error.status === "number"
    ? error.status
    : undefined;
}

/** `ErrorScreen` wired to the router: reads the status off a thrown error and retries by reloading route data. */
export function RouteErrorScreen({ error }: { error: unknown }) {
  const router = useRouter();
  const { reset } = useQueryErrorResetBoundary();

  useEffect(() => {
    reset();
  }, [reset]);

  return (
    <ErrorScreen error={error} status={statusOf(error)} onRetry={() => void router.invalidate()} />
  );
}

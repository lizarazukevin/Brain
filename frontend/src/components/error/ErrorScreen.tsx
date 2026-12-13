import { LostPlanet } from "#/components/ui";

type ErrorScreenProps = {
  /** HTTP status, if the server answered at all. */
  status?: number;
  message?: string;
  onRetry?: () => void;
  /** Raw error, shown only in development builds. */
  error?: unknown;
};

function defaultMessage(status?: number) {
  if (status === 404) return "That page drifted out of orbit.";
  if (status === 403) return "This airlock is locked.";
  if (status && status >= 500) return "The server tripped over a moon rock.";
  return "Something went wrong loading this page.";
}

function formatError(error: unknown) {
  return error instanceof Error ? (error.stack ?? error.message) : JSON.stringify(error, null, 2);
}

function DevDetails({ error }: { error: unknown }) {
  return (
    <details className="w-full max-w-xl text-left text-xs text-offwhite/70">
      <summary className="cursor-pointer text-center text-gold/60">Developer details</summary>
      <pre className="mt-2 max-h-48 overflow-auto whitespace-pre-wrap">{formatError(error)}</pre>
    </details>
  );
}

export function ErrorScreen({ status, message, onRetry, error }: ErrorScreenProps) {
  return (
    <div
      role="alert"
      className="flex flex-1 flex-col items-center justify-center gap-4 p-6 text-center font-mono"
    >
      <LostPlanet />
      <p className="text-lg font-bold text-offwhite">{message ?? defaultMessage(status)}</p>
      {status != null && <p className="text-sm text-gold/60">Error {status}</p>}

      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="rounded-lg border border-gold/60 px-4 py-2 text-sm text-gold hover:bg-gold/10 focus-visible:ring-2 focus-visible:ring-gold"
        >
          Try again
        </button>
      )}

      {import.meta.env.DEV && error != null && <DevDetails error={error} />}
    </div>
  );
}

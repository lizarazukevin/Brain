type ErrorScreenProps = {
  /** HTTP status, if the server answered at all. */
  status?: number;
  onRetry?: () => void;
  message?: string;
  /** Raw error, shown only in development builds. */
  error?: unknown;
};

function messageFor(status?: number) {
  if (status === 404) return "That page drifted out of orbit.";
  if (status === 403) return "This airlock is locked.";
  if (status && status >= 500) return "The server tripped over a moon rock.";
  return "Something went wrong loading this page.";
}

export function ErrorScreen({ status, onRetry, message, error }: ErrorScreenProps) {
  return (
    <div
      role="alert"
      className="flex flex-1 flex-col items-center justify-center gap-4 p-6 text-center font-mono"
    >
      <svg
        aria-hidden
        viewBox="0 0 120 100"
        className="w-40 animate-float motion-reduce:animate-none"
      >
        <circle cx="60" cy="50" r="30" className="fill-gold" />
        <ellipse
          cx="60"
          cy="56"
          rx="52"
          ry="12"
          fill="none"
          strokeWidth="3"
          className="stroke-offwhite/50"
        />
        <circle cx="50" cy="42" r="3.5" className="fill-space-dark" />
        <circle cx="70" cy="42" r="3.5" className="fill-space-dark" />
        <path
          d="M54 52q6-6 12 0"
          fill="none"
          strokeWidth="2.5"
          strokeLinecap="round"
          className="stroke-space-dark"
        />
        <path d="M76 46q5 7 0 9q-5-2 0-9" className="fill-offwhite" />
      </svg>

      <p className="text-lg font-bold text-offwhite">{message ?? messageFor(status)}</p>
      {status && <p className="text-sm text-gold/60">Error {status}</p>}

      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="rounded-lg border border-gold/60 px-4 py-2 text-sm text-gold hover:bg-gold/10 focus-visible:ring-2 focus-visible:ring-gold"
        >
          Try again
        </button>
      )}

      {import.meta.env.DEV && error != null && (
        <details className="w-full max-w-xl text-left text-xs text-offwhite/70">
          <summary className="cursor-pointer text-center text-gold/60">Developer details</summary>
          <pre className="mt-2 max-h-48 overflow-auto whitespace-pre-wrap">
            {error instanceof Error
              ? (error.stack ?? error.message)
              : JSON.stringify(error, null, 2)}
          </pre>
        </details>
      )}
    </div>
  );
}

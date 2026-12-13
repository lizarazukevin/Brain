import { useMatches } from "@tanstack/react-router";

import { TerminalFooter } from "./TerminalFooter";
import { TerminalHeader } from "./TerminalHeader";

import type { ReactNode } from "react";

function useTerminalTitle() {
  const pathname = useMatches({
    select: (matches) => matches[matches.length - 1].pathname,
  });
  const segments = pathname.split("/").filter(Boolean).map(decodeURIComponent);
  return `SYS://${["KLIZ", ...segments].join("/")}`;
}

type TerminalProps = {
  children: ReactNode;
  title?: string;
  className?: string;
  fill?: boolean;
};

export function Terminal({ children, title, className = "", fill = false }: TerminalProps) {
  const routeTitle = useTerminalTitle();

  return (
    <div className="h-dvh overflow-hidden flex items-center justify-center p-0 lg:p-4">
      <div className="relative z-10 w-full lg:w-[90vw] lg:max-w-5xl">
        <div aria-hidden className="terminal-glow lg:block" />
        <div
          className={`
            relative flex flex-col h-dvh short:flex-row
            ${fill ? "lg:h-[85dvh]" : "lg:h-auto lg:max-h-[85vh]"}
            bg-space-dark/75 backdrop-blur-xl backdrop-saturate-150
            rounded-none lg:rounded-xl
            overflow-hidden
            shadow-terminal
            ${className}
          `}
        >
          <TerminalHeader title={title ?? routeTitle} />

          <div
            className={`relative min-h-0 flex-1 p-page font-mono text-offwhite selection:bg-llama/30 ${
              fill ? "flex flex-col overflow-hidden" : "overflow-y-auto"
            }`}
          >
            {children}
          </div>

          <TerminalFooter />
        </div>

        <div aria-hidden className="edge-light rounded-none lg:rounded-xl" />
      </div>
    </div>
  );
}

import { Link } from "@tanstack/react-router";

import pixelated_logo from "#/assets/pixelated_logo.png";

type TerminalHeaderProps = {
  title: string;
};

export function TerminalHeader({ title }: TerminalHeaderProps) {
  return (
    <div className="flex items-center justify-between px-4 py-3 bg-space-light/50 border-b border-space-border select-none short:hidden">
      <div className="flex gap-2">
        <div className="w-3 h-3 rounded-full bg-space-border" />
        <div className="w-3 h-3 rounded-full bg-space-border" />
        <div className="w-3 h-3 rounded-full bg-space-border" />
      </div>

      <div className="text-[10px] sm:text-xs text-gold/80 tracking-widest uppercase font-semibold">
        {title}
      </div>

      <Link
        to="/"
        aria-label="Return to Home"
        className="w-8 h-8 opacity-80 hover:opacity-100 transition-opacity"
      >
        <img
          src={pixelated_logo}
          alt="KLIZ logo"
          width={32}
          height={32}
          className="w-full h-full object-contain"
        />
      </Link>
    </div>
  );
}

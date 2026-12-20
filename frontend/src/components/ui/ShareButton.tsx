import { Check, Share2 } from "lucide-react";
import { useState } from "react";

import type { MouseEvent } from "react";

type ShareButtonProps = {
  /** A path or full URL; copied as an absolute URL. */
  href: string;
  label: string;
  /** `icon` for cards, `text` for terminal-style headers (matches `[ ESC ]`). */
  variant?: "icon" | "text";
};

/** Copies the absolute URL for `href`. Safe to place inside a `<Link>`. */
export function ShareButton({ href, label, variant = "icon" }: ShareButtonProps) {
  const [copied, setCopied] = useState(false);

  async function copyLink(e: MouseEvent) {
    e.preventDefault();
    e.stopPropagation();

    try {
      await navigator.clipboard.writeText(new URL(href, window.location.origin).href);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable or denied.
    }
  }

  return (
    <button
      type="button"
      onClick={copyLink}
      aria-label={copied ? "Link copied" : label}
      className={`shrink-0 rounded-md text-gold/80 transition-colors cursor-pointer hover:text-white ${
        variant === "text" ? "text-xs" : ""
      }`}
    >
      {variant === "text" ? (
        copied ? (
          "[ COPIED ]"
        ) : (
          "[ SHARE ]"
        )
      ) : copied ? (
        <Check className="size-5" />
      ) : (
        <Share2 className="size-5" />
      )}
    </button>
  );
}

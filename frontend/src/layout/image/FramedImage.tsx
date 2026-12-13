import { useState } from "react";

import { CornerBrackets } from "./CornerBrackets";

import type { ReactNode } from "react";

const FIT = { cover: "object-cover", contain: "object-contain" } as const;

type FramedImageProps = {
  src: string | null;
  alt: string;
  fallback?: ReactNode;
  fit?: "cover" | "contain";
  grayscale?: boolean;
  imagePadding?: string;
  background?: string;
  framed?: boolean;
  rounded?: boolean;
  /** Sizing and spacing of the outer box. */
  className?: string;
  /** Edge of the square holding the image. */
  plateClassName?: string;
};

export function FramedImage({
  src,
  alt,
  fallback,
  fit = "cover",
  grayscale = false,
  imagePadding = "",
  background = "bg-space-light/40",
  framed = true,
  rounded = false,
  className = "mx-auto w-full max-w-60 p-1.5",
  plateClassName = "ring-1 ring-white/10",
}: FramedImageProps) {
  // Remember *which* src failed, so a new src gets a fresh attempt.
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const imageSrc = src && src !== failedSrc ? src : null;

  return (
    <div className={`relative ${className}`}>
      {framed && <CornerBrackets />}

      <div
        className={`aspect-square overflow-hidden ${plateClassName} ${rounded ? "rounded-lg" : ""} ${background}`}
      >
        {imageSrc ? (
          <img
            src={imageSrc}
            alt={alt}
            loading="lazy"
            decoding="async"
            draggable={false}
            onError={() => setFailedSrc(imageSrc)}
            className={[
              "size-full",
              FIT[fit],
              imagePadding,
              grayscale ? "grayscale transition duration-500 hover:grayscale-0" : "",
            ].join(" ")}
          />
        ) : (
          fallback
        )}
      </div>
    </div>
  );
}

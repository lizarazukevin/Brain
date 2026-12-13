/** The sad planet on every error screen. */
export function LostPlanet() {
  return (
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
  );
}

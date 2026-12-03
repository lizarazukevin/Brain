type EndLabelProps = { year: number; tag: string | null; align: "left" | "right" };

/** Year plus its NOW / LATEST / ORIGIN tag at an end of the slider. */
export function EndLabel({ year, tag, align }: EndLabelProps) {
  return (
    <span
      className={`flex w-11 shrink-0 flex-col gap-0.5 leading-none ${
        align === "left" ? "items-start" : "items-end"
      }`}
    >
      <span className="text-sm font-bold text-gold/80 [text-shadow:0_0_6px_rgba(209,104,52,0.8)]">
        {year}
      </span>
      {tag && (
        <span className="text-[8px] font-semibold tracking-widest text-llama [text-shadow:0_0_6px_rgba(209,104,52,0.8)]">
          {tag}
        </span>
      )}
    </span>
  );
}

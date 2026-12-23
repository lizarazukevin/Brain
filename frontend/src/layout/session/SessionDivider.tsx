type SessionDividerProps = {
  percent?: number;
  className?: string;
  dashed?: boolean;
};

export function SessionDivider({ percent = 100, dashed = false, className }: SessionDividerProps) {
  return (
    <div
      aria-hidden="true"
      className={`mx-auto border-t border-space-border/60 ${dashed ? "border-dashed" : ""} ${className ?? ""}`}
      style={{ width: `${percent}%` }}
    />
  );
}

type SessionDividerProps = {
  percent?: number;
  className?: string;
};

export function SessionDivider({ percent = 100, className }: SessionDividerProps) {
  return (
    <div
      aria-hidden="true"
      className={`mx-auto border-t border-space-border/60 ${className ?? ""}`}
      style={{ width: `${percent}%` }}
    />
  );
}

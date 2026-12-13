type SessionDividerProps = {
  percent?: number;
};

export function SessionDivider({ percent = 100 }: SessionDividerProps) {
  return (
    <div
      aria-hidden="true"
      className="mx-auto border-t border-space-border/60"
      style={{ width: `${percent}%` }}
    />
  );
}

export function EmptyTimeline({ className }: { className: string }) {
  return (
    <div className={`flex items-center justify-center text-sm text-gold/50 ${className}`}>
      No records found for this filter.
    </div>
  );
}

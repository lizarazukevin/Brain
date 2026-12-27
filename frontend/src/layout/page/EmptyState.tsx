export function EmptyState({ message, className = "" }: { message: string; className?: string }) {
  return (
    <div className={`flex items-center justify-center text-sm text-gold/50 ${className}`}>
      {message}
    </div>
  );
}

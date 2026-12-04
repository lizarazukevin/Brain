type CareerHeaderProps = { stats: { label: string; value: number }[] };

/** Title and career stats. Compacts on short landscape screens. */
export function CareerHeader({ stats }: CareerHeaderProps) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between short:flex-row short:items-end short:gap-3">
      <div>
        <p className="mb-2 text-xs text-gold opacity-80 short:mb-1">// SYSTEM.LOG</p>
        <h1 className="text-3xl font-bold tracking-tight text-offwhite sm:text-4xl short:text-2xl">
          Career Graph
        </h1>
      </div>

      <dl className="flex flex-wrap gap-x-6 gap-y-2 short:flex-nowrap">
        {stats.map(({ label, value }) => (
          <div key={label}>
            <dt className="text-[10px] font-bold tracking-wider text-gold/60 uppercase">{label}</dt>
            <dd className="text-xl font-bold text-llama short:text-lg short:leading-tight">
              {value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

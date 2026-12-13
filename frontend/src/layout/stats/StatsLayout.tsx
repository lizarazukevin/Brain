export type Stat = { label: string; value: string | number };

type StatsLayoutProps = {
  stats: Stat[];
  detail?: boolean;
};

export function StatsLayout({ stats, detail = false }: StatsLayoutProps) {
  const detailStyle = detail ? "text-(--aura)" : "text-llama";

  return (
    <dl className="flex flex-wrap gap-x-6 gap-y-2 short:flex-nowrap">
      {stats.map(({ label, value }) => (
        <div key={label}>
          <dt className="text-[10px] font-bold tracking-wider text-gold/60 uppercase">{label}</dt>
          <dd className={`text-xl font-bold short:text-lg short:leading-tight ${detailStyle}`}>
            {value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

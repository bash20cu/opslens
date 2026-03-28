interface KpiCardProps {
  label: string;
  value: number | string;
  helpText: string;
}

export function KpiCard({ label, value, helpText }: KpiCardProps) {
  return (
    <article className="rounded-[1.75rem] border border-white/70 bg-white/95 p-6 shadow-[0_16px_60px_rgba(15,23,42,0.08)] backdrop-blur">
      <p className="text-sm font-medium uppercase tracking-[0.14em] text-slate-500">{label}</p>
      <p className="mt-4 text-4xl font-semibold tracking-tight text-slate-900">{value}</p>
      <p className="mt-3 text-sm leading-6 text-slate-600">{helpText}</p>
    </article>
  );
}

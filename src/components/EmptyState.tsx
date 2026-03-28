interface EmptyStateProps {
  title: string;
  description: string;
}

export function EmptyState({ title, description }: EmptyStateProps) {
  return (
    <section className="rounded-[2rem] border border-dashed border-slate-300 bg-white/90 p-12 text-center shadow-[0_18px_70px_rgba(15,23,42,0.08)]">
      <h2 className="text-2xl font-semibold tracking-tight text-slate-900">{title}</h2>
      <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-600">{description}</p>
    </section>
  );
}

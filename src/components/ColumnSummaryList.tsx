import type { ColumnSummary } from '../lib/types';

interface ColumnSummaryListProps {
  columns: ColumnSummary[];
  title: string;
  description: string;
  detectedTypeLabel: string;
  missingLabel: string;
  uniqueLabel: string;
  samplesLabel: string;
  noSampleValues: string;
  columnTypeLabels: Record<'numeric' | 'categorical' | 'text', string>;
}

export function ColumnSummaryList({
  columns,
  title,
  description,
  detectedTypeLabel,
  missingLabel,
  uniqueLabel,
  samplesLabel,
  noSampleValues,
  columnTypeLabels
}: ColumnSummaryListProps) {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-5">
        <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
        <p className="mt-1 text-sm text-slate-600">{description}</p>
      </div>

      <div className="space-y-3">
        {columns.map((column) => (
          <article
            key={column.name}
            className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="font-semibold text-slate-900">{column.name}</h3>
                <p className="mt-1 text-sm text-slate-600">
                  {detectedTypeLabel}:{' '}
                  <span className="font-medium">{columnTypeLabels[column.type]}</span>
                </p>
              </div>

              <div className="flex flex-wrap gap-2 text-xs text-slate-700">
                <span className="rounded-full bg-white px-3 py-1">
                  {missingLabel}: {column.missing}
                </span>
                <span className="rounded-full bg-white px-3 py-1">
                  {uniqueLabel}: {column.uniqueValues}
                </span>
              </div>
            </div>

            <p className="mt-3 text-sm text-slate-600">
              {samplesLabel}:{' '}
              {column.sampleValues.length > 0 ? column.sampleValues.join(', ') : noSampleValues}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

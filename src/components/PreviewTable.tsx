import type { DataRow } from '../lib/types';

interface PreviewTableProps {
  headers: string[];
  rows: DataRow[];
  title: string;
  description: string;
}

export function PreviewTable({ headers, rows, title, description }: PreviewTableProps) {
  return (
    <section className="rounded-[2rem] border border-white/70 bg-white/95 shadow-[0_18px_70px_rgba(15,23,42,0.08)]">
      <div className="border-b border-slate-200 px-6 py-5">
        <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
        <p className="mt-1 text-sm text-slate-600">{description}</p>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
          <thead className="bg-slate-50">
            <tr>
              {headers.map((header) => (
                <th key={header} className="px-4 py-4 font-semibold text-slate-700">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map((row, rowIndex) => (
              <tr key={`preview-row-${rowIndex}`} className="align-top">
                {headers.map((header) => (
                  <td key={`${rowIndex}-${header}`} className="max-w-[220px] px-4 py-4 text-slate-700">
                    <span className="block truncate">{row[header] === null ? '—' : String(row[header])}</span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

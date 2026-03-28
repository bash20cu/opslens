import type { DataRow } from '../lib/types';

interface PreviewTableProps {
  headers: string[];
  rows: DataRow[];
  title: string;
  description: string;
}

export function PreviewTable({ headers, rows, title, description }: PreviewTableProps) {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white shadow-sm">
      <div className="border-b border-slate-200 px-6 py-4">
        <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
        <p className="mt-1 text-sm text-slate-600">{description}</p>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
          <thead className="bg-slate-50">
            <tr>
              {headers.map((header) => (
                <th key={header} className="px-4 py-3 font-semibold text-slate-700">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map((row, rowIndex) => (
              <tr key={`preview-row-${rowIndex}`} className="align-top">
                {headers.map((header) => (
                  <td key={`${rowIndex}-${header}`} className="max-w-[220px] px-4 py-3 text-slate-700">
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

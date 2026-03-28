import {
  Bar,
  BarChart,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts';

import type { ChartDatum } from '../lib/types';

interface ChartsPanelProps {
  barChartData: ChartDatum[];
  pieChartData: ChartDatum[];
  barChartHeading: string;
  barChartDescription: string;
  pieChartHeading: string;
  pieChartDescription: string;
  emptyBarChartMessage: string;
  emptyPieChartMessage: string;
}

const PIE_COLORS = ['#0f766e', '#0ea5e9', '#f59e0b', '#ef4444', '#8b5cf6', '#14b8a6'];

function EmptyChart({ message }: { message: string }) {
  return (
    <div className="flex h-[280px] items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center text-sm text-slate-500">
      {message}
    </div>
  );
}

export function ChartsPanel({
  barChartData,
  pieChartData,
  barChartHeading,
  barChartDescription,
  pieChartHeading,
  pieChartDescription,
  emptyBarChartMessage,
  emptyPieChartMessage
}: ChartsPanelProps) {
  return (
    <section className="grid gap-6 lg:grid-cols-2">
      <article className="rounded-[2rem] border border-white/70 bg-white/95 p-7 shadow-[0_18px_70px_rgba(15,23,42,0.08)] backdrop-blur">
        <h2 className="text-lg font-semibold text-slate-900">{barChartHeading}</h2>
        <p className="mt-1 text-sm text-slate-600">{barChartDescription}</p>

        <div className="mt-5">
          {barChartData.length > 0 ? (
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barChartData}>
                  <XAxis dataKey="label" tickLine={false} axisLine={false} fontSize={12} />
                  <YAxis tickLine={false} axisLine={false} fontSize={12} />
                  <Tooltip />
                  <Bar dataKey="value" radius={[10, 10, 0, 0]} fill="#0f766e" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <EmptyChart message={emptyBarChartMessage} />
          )}
        </div>
      </article>

      <article className="rounded-[2rem] border border-white/70 bg-white/95 p-7 shadow-[0_18px_70px_rgba(15,23,42,0.08)] backdrop-blur">
        <h2 className="text-lg font-semibold text-slate-900">{pieChartHeading}</h2>
        <p className="mt-1 text-sm text-slate-600">{pieChartDescription}</p>

        <div className="mt-5">
          {pieChartData.length > 0 ? (
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieChartData}
                    dataKey="value"
                    nameKey="label"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={3}
                  >
                    {pieChartData.map((entry, index) => (
                      <Cell key={`${entry.label}-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <EmptyChart message={emptyPieChartMessage} />
          )}
        </div>
      </article>
    </section>
  );
}

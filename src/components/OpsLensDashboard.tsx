import { useEffect, useState } from 'react';

import { analyzeDataset } from '../lib/data-analysis';
import { DataFileError, parseDataFile } from '../lib/file-parser';
import { DEFAULT_LOCALE, getUiCopy, localeOptions, type Locale } from '../lib/i18n';
import type { ParsedDataset } from '../lib/types';
import { ChartsPanel } from './ChartsPanel';
import { ColumnSummaryList } from './ColumnSummaryList';
import { EmptyState } from './EmptyState';
import { KpiCard } from './KpiCard';
import { PreviewTable } from './PreviewTable';

const ACCEPTED_FILES = '.csv,.xlsx,.xls';

export function OpsLensDashboard() {
  const [locale, setLocale] = useState<Locale>(DEFAULT_LOCALE);
  const [dataset, setDataset] = useState<ParsedDataset | null>(null);
  const [error, setError] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const analysis = dataset ? analyzeDataset(dataset) : null;
  const copy = getUiCopy(locale);

  useEffect(() => {
    const savedLocale = window.localStorage.getItem('opslens-locale') as Locale | null;

    if (savedLocale && localeOptions.some((option) => option.value === savedLocale)) {
      setLocale(savedLocale);
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem('opslens-locale', locale);
    document.documentElement.lang = locale;
    document.title = copy.pageTitle;
  }, [copy.pageTitle, locale]);

  async function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      // Parsing happens entirely in the browser, with no backend involved.
      const parsed = await parseDataFile(file);
      setDataset(parsed);
    } catch (err) {
      const message =
        err instanceof DataFileError ? copy.parseErrors[err.code] : copy.parseErrors.generic;
      setDataset(null);
      setError(message);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="space-y-8">
      <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal-700">{copy.brandTag}</p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-900">{copy.heroTitle}</h1>
            <p className="mt-4 text-base leading-7 text-slate-600">{copy.heroDescription}</p>
          </div>

          <div className="flex flex-col items-start gap-3 sm:items-end">
            <label className="text-sm font-medium text-slate-600">
              {copy.languageLabel}
              <select
                value={locale}
                onChange={(event) => setLocale(event.target.value as Locale)}
                className="mt-2 block w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none transition focus:border-teal-600"
              >
                {localeOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="inline-flex cursor-pointer items-center justify-center rounded-2xl bg-slate-900 px-5 py-3 text-sm font-medium text-white transition hover:bg-slate-800">
              <input
                type="file"
                accept={ACCEPTED_FILES}
                onChange={handleFileChange}
                className="hidden"
              />
              {isLoading ? copy.processingButton : copy.uploadButton}
            </label>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-3 text-sm text-slate-500">
          <span className="rounded-full bg-slate-100 px-3 py-1">{copy.clientSideBadge}</span>
          <span className="rounded-full bg-slate-100 px-3 py-1">{copy.fileTypesBadge}</span>
          <span className="rounded-full bg-slate-100 px-3 py-1">{copy.noAuthBadge}</span>
        </div>

        {dataset ? (
          <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600">
            {copy.uploadedFileLabel}: <span className="font-medium text-slate-900">{dataset.fileName}</span>
          </div>
        ) : null}

        {error ? (
          <div className="mt-6 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
            {error}
          </div>
        ) : null}
      </section>

      {!dataset ? (
        <EmptyState
          title={copy.emptyStateTitle}
          description={copy.emptyStateDescription}
        />
      ) : null}

      {dataset && dataset.rows.length === 0 ? (
        <EmptyState
          title={copy.emptyRowsTitle}
          description={copy.emptyRowsDescription}
        />
      ) : null}

      {dataset && analysis && dataset.rows.length > 0 ? (
        <>
          <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            <KpiCard label={copy.kpiTotalRows} value={analysis.kpis.totalRows} helpText={copy.kpiTotalRowsHelp} />
            <KpiCard
              label={copy.kpiTotalColumns}
              value={analysis.kpis.totalColumns}
              helpText={copy.kpiTotalColumnsHelp}
            />
            <KpiCard
              label={copy.kpiMissingValues}
              value={analysis.kpis.missingValues}
              helpText={copy.kpiMissingValuesHelp}
            />
            <KpiCard
              label={copy.kpiNumericColumns}
              value={analysis.kpis.numericColumns}
              helpText={copy.kpiNumericColumnsHelp}
            />
          </section>

          <ChartsPanel
            barChartData={analysis.barChartData}
            pieChartData={analysis.pieChartData.map((item) => ({
              ...item,
              label:
                item.label === '__other__'
                  ? copy.otherLabel
                  : item.label === '__empty__'
                    ? copy.emptyCellLabel
                    : item.label
            }))}
            barChartHeading={copy.barChartHeading}
            barChartDescription={copy.barChartDescription}
            pieChartHeading={copy.pieChartHeading}
            pieChartDescription={
              analysis.pieChartColumnName
                ? copy.pieChartDescriptionWithColumn(analysis.pieChartColumnName)
                : copy.pieChartDescriptionEmpty
            }
            emptyBarChartMessage={copy.emptyBarChart}
            emptyPieChartMessage={copy.emptyPieChart}
          />

          <PreviewTable
            headers={dataset.headers}
            rows={analysis.previewRows}
            title={copy.previewTitle}
            description={copy.previewDescription}
          />

          <ColumnSummaryList
            columns={analysis.columnSummaries}
            title={copy.summaryTitle}
            description={copy.summaryDescription}
            detectedTypeLabel={copy.detectedTypeLabel}
            missingLabel={copy.missingLabel}
            uniqueLabel={copy.uniqueLabel}
            samplesLabel={copy.samplesLabel}
            noSampleValues={copy.noSampleValues}
            columnTypeLabels={copy.columnTypeLabels}
          />
        </>
      ) : null}
    </div>
  );
}

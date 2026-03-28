import { useEffect, useState } from 'react';

import { analyzeDataset } from '../lib/data-analysis';
import { DataFileError, parseDataFile } from '../lib/file-parser';
import { DEFAULT_LOCALE, getUiCopy, localeOptions, type Locale } from '../lib/i18n';
import type { ParsedDataset } from '../lib/types';
import { ChartsPanel } from './ChartsPanel';
import { ColumnSummaryList } from './ColumnSummaryList';
import { EmptyState } from './EmptyState';
import { KpiCard } from './KpiCard';
import { OpsLensLogo } from './OpsLensLogo';
import { PreviewTable } from './PreviewTable';
import { Spinner } from './Spinner';
import { UploadDropzone } from './UploadDropzone';

const ACCEPTED_FILES = '.csv,.xlsx,.xls';
const DEMO_DATASET = `Region,Team,Incidents,ResolutionHours,SLA,Status
North,Platform,14,3.2,98,Healthy
North,Support,21,5.1,93,Watch
South,Infrastructure,9,2.4,99,Healthy
South,Security,12,6.8,89,At Risk
West,Platform,18,4.3,95,Watch
West,Support,25,5.7,91,At Risk
East,Infrastructure,11,3.1,97,Healthy
East,Security,8,2.9,99,Healthy
Central,Platform,16,4.8,94,Watch
Central,Support,19,5.4,92,Watch
`;

export function OpsLensDashboard() {
  const [locale, setLocale] = useState<Locale>(DEFAULT_LOCALE);
  const [dataset, setDataset] = useState<ParsedDataset | null>(null);
  const [lastUploadedFileName, setLastUploadedFileName] = useState('');
  const [error, setError] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [isDragActive, setIsDragActive] = useState(false);
  const [showSuccessState, setShowSuccessState] = useState(false);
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

  async function processFile(file: File | null) {
    if (!file) {
      return;
    }

    setIsLoading(true);
    setIsDragActive(false);
    setError('');
    setShowSuccessState(false);
    setLastUploadedFileName(file.name);

    try {
      // Parsing happens entirely in the browser, with no backend involved.
      const parsed = await parseDataFile(file);
      setDataset(parsed);
      setShowSuccessState(true);
    } catch (err) {
      const message =
        err instanceof DataFileError ? copy.parseErrors[err.code] : copy.parseErrors.generic;
      setDataset(null);
      setError(message);
      setShowSuccessState(false);
    } finally {
      setIsLoading(false);
    }
  }

  async function handleDemoDataset() {
    const demoFile = new File([DEMO_DATASET], 'opslens-demo.csv', {
      type: 'text/csv'
    });

    await processFile(demoFile);
  }

  async function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    await processFile(event.target.files?.[0] ?? null);
    event.target.value = '';
  }

  function handleDragEnter(event: React.DragEvent<HTMLLabelElement>) {
    event.preventDefault();
    setIsDragActive(true);
  }

  function handleDragLeave(event: React.DragEvent<HTMLLabelElement>) {
    event.preventDefault();
    const relatedTarget = event.relatedTarget as Node | null;

    if (relatedTarget && event.currentTarget.contains(relatedTarget)) {
      return;
    }

    setIsDragActive(false);
  }

  function handleDragOver(event: React.DragEvent<HTMLLabelElement>) {
    event.preventDefault();
    setIsDragActive(true);
  }

  async function handleDrop(event: React.DragEvent<HTMLLabelElement>) {
    event.preventDefault();
    setIsDragActive(false);
    await processFile(event.dataTransfer.files?.[0] ?? null);
  }

  return (
    <div className="space-y-12 lg:space-y-16">
      <section className="relative overflow-hidden rounded-[2.5rem] border border-white/60 bg-[linear-gradient(180deg,rgba(255,255,255,0.96)_0%,rgba(240,253,250,0.94)_100%)] px-6 py-8 shadow-[0_30px_120px_rgba(15,23,42,0.10)] sm:px-8 sm:py-10 lg:px-12 lg:py-14">
        <div className="absolute inset-x-0 top-0 h-32 bg-[radial-gradient(circle_at_top,rgba(20,184,166,0.18),transparent_65%)]" />

        <div className="relative">
          <div className="flex items-start justify-between gap-6">
            <OpsLensLogo compact />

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
          </div>

          <div className="mx-auto mt-8 max-w-4xl text-center">
            <div className="flex justify-center">
              <OpsLensLogo />
            </div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-teal-700">{copy.heroEyebrow}</p>
            <h1 className="mt-5 text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              {copy.heroTitle}
            </h1>
            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-600">{copy.heroDescription}</p>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-500">{copy.heroSecondaryText}</p>
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-3 text-sm text-slate-500">
            <span className="rounded-full bg-white px-4 py-2 shadow-sm">{copy.clientSideBadge}</span>
            <span className="rounded-full bg-white px-4 py-2 shadow-sm">{copy.fileTypesBadge}</span>
            <span className="rounded-full bg-white px-4 py-2 shadow-sm">{copy.noAuthBadge}</span>
          </div>

          <div className="mx-auto mt-10 max-w-4xl">
            <UploadDropzone
              acceptedFiles={ACCEPTED_FILES}
              isActive={isDragActive}
              isLoading={isLoading}
              title={copy.dropzoneTitle}
              description={copy.dropzoneDescription}
              hint={copy.dropzoneHint}
              activeMessage={copy.dropzoneActive}
              buttonLabel={copy.uploadButton}
              onChange={handleFileChange}
              onDragEnter={handleDragEnter}
              onDragLeave={handleDragLeave}
              onDragOver={handleDragOver}
              onDrop={handleDrop}
            />

            <div className="mt-5 flex justify-center">
              <button
                type="button"
                onClick={handleDemoDataset}
                disabled={isLoading}
                className="inline-flex items-center rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-teal-300 hover:text-teal-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {copy.demoButton}
              </button>
            </div>
          </div>

          {isLoading ? (
            <div className="mt-6 flex justify-center">
              <div className="rounded-2xl border border-teal-100 bg-white px-5 py-4 shadow-[0_12px_40px_rgba(15,118,110,0.08)]">
                <Spinner label={copy.processingButton} />
              </div>
            </div>
          ) : null}

          {showSuccessState && dataset ? (
            <div className="mx-auto mt-6 max-w-3xl rounded-[1.75rem] border border-emerald-200 bg-emerald-50/90 px-5 py-4 text-left shadow-[0_12px_40px_rgba(16,185,129,0.08)]">
              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white">
                  <svg viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor">
                    <path fillRule="evenodd" d="M16.704 5.29a1 1 0 0 1 .006 1.414l-7.2 7.261a1 1 0 0 1-1.42.003L4.3 10.176a1 1 0 1 1 1.4-1.428l3.08 3.02 6.5-6.552a1 1 0 0 1 1.424-.006Z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <p className="font-semibold text-emerald-900">{copy.successTitle}</p>
                  <p className="mt-1 text-sm leading-6 text-emerald-800">
                    {copy.successDescription}
                  </p>
                  <p className="mt-2 text-sm text-emerald-900">
                    {copy.uploadedFileLabel}: <span className="font-semibold">{dataset.fileName}</span>
                  </p>
                </div>
              </div>
            </div>
          ) : null}

          {error ? (
            <div className="mx-auto mt-6 max-w-3xl rounded-[1.75rem] border border-rose-200 bg-rose-50 px-5 py-4 text-sm text-rose-700 shadow-[0_12px_40px_rgba(244,63,94,0.08)]">
              {error}
            </div>
          ) : null}

          {lastUploadedFileName && !isLoading && !error && !dataset ? (
            <div className="mt-6 text-center text-sm text-slate-500">{lastUploadedFileName}</div>
          ) : null}
        </div>
      </section>

      {!dataset && !isLoading ? (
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
          <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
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

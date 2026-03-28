import type {
  ChartDatum,
  ColumnSummary,
  ColumnType,
  DataRow,
  DatasetAnalysis,
  KpiMetrics,
  ParsedDataset
} from './types';

const PREVIEW_ROW_COUNT = 10;
const MAX_SAMPLE_VALUES = 3;
const MAX_PIE_SEGMENTS = 5;
const MAX_BAR_ITEMS = 8;

function isMissingValue(value: unknown): boolean {
  return value === null || value === undefined || value === '';
}

function toDisplayText(value: unknown): string {
  if (isMissingValue(value)) {
    return '';
  }

  return String(value);
}

function toNumber(value: unknown): number | null {
  if (typeof value === 'number' && Number.isFinite(value)) {
    return value;
  }

  if (typeof value === 'string') {
    const normalized = value.replace(/,/g, '').trim();

    if (normalized === '') {
      return null;
    }

    const parsed = Number(normalized);
    return Number.isFinite(parsed) ? parsed : null;
  }

  return null;
}

function detectColumnType(values: Array<string | number | null>): ColumnType {
  const nonEmptyValues = values.filter((value) => !isMissingValue(value));

  if (!nonEmptyValues.length) {
    return 'text';
  }

  const numericValues = nonEmptyValues.map(toNumber).filter((value): value is number => value !== null);

  if (numericValues.length === nonEmptyValues.length) {
    return 'numeric';
  }

  // Heurística simple: pocas categorías repetidas suele indicar una columna categórica.
  const uniqueValues = new Set(nonEmptyValues.map((value) => String(value))).size;
  const uniqueRatio = uniqueValues / nonEmptyValues.length;

  if (uniqueValues <= 10 && uniqueRatio <= 0.6) {
    return 'categorical';
  }

  return 'text';
}

function buildKpis(headers: string[], rows: DataRow[], columnSummaries: ColumnSummary[]): KpiMetrics {
  const missingValues = rows.reduce((total, row) => {
    return total + headers.filter((header) => isMissingValue(row[header])).length;
  }, 0);

  return {
    totalRows: rows.length,
    totalColumns: headers.length,
    missingValues,
    numericColumns: columnSummaries.filter((summary) => summary.type === 'numeric').length
  };
}

function buildColumnSummaries(headers: string[], rows: DataRow[]): ColumnSummary[] {
  return headers.map((header) => {
    const values = rows.map((row) => row[header] ?? null);
    const type = detectColumnType(values);
    const missing = values.filter((value) => isMissingValue(value)).length;
    const uniqueValues = new Set(values.filter((value) => !isMissingValue(value)).map(String)).size;
    const sampleValues = Array.from(
      new Set(values.filter((value) => !isMissingValue(value)).map((value) => toDisplayText(value)))
    ).slice(0, MAX_SAMPLE_VALUES);

    return {
      name: header,
      type,
      missing,
      uniqueValues,
      sampleValues
    };
  });
}

function buildBarChartData(rows: DataRow[], summaries: ColumnSummary[]): ChartDatum[] {
  const numericColumns = summaries.filter((summary) => summary.type === 'numeric');

  if (!numericColumns.length) {
    return [];
  }

  const data = numericColumns
    .map((summary) => {
      const numericValues = rows
        .map((row) => toNumber(row[summary.name]))
        .filter((value): value is number => value !== null);

      const average =
        numericValues.length > 0
          ? numericValues.reduce((total, value) => total + value, 0) / numericValues.length
          : 0;

      return {
        label: summary.name,
        value: Number(average.toFixed(2))
      };
    })
    .sort((a, b) => b.value - a.value)
    .slice(0, MAX_BAR_ITEMS);

  return data;
}

function buildPieChartData(rows: DataRow[], summaries: ColumnSummary[]): {
  data: ChartDatum[];
  columnName: string | null;
} {
  const categoricalColumn = summaries.find((summary) => summary.type === 'categorical');

  if (!categoricalColumn) {
    return {
      data: [],
      columnName: null
    };
  }

  const counts = new Map<string, number>();

  rows.forEach((row) => {
    const label = toDisplayText(row[categoricalColumn.name]) || '__empty__';
    counts.set(label, (counts.get(label) ?? 0) + 1);
  });

  const sortedEntries = Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
  const topEntries = sortedEntries.slice(0, MAX_PIE_SEGMENTS);
  const remainingTotal = sortedEntries.slice(MAX_PIE_SEGMENTS).reduce((sum, [, value]) => sum + value, 0);
  const data = topEntries.map(([label, value]) => ({ label, value }));

  return {
    data: remainingTotal > 0 ? [...data, { label: '__other__', value: remainingTotal }] : data,
    columnName: categoricalColumn.name
  };
}

export function analyzeDataset(dataset: ParsedDataset): DatasetAnalysis {
  const columnSummaries = buildColumnSummaries(dataset.headers, dataset.rows);
  const kpis = buildKpis(dataset.headers, dataset.rows, columnSummaries);
  const barChartData = buildBarChartData(dataset.rows, columnSummaries);
  const pieChart = buildPieChartData(dataset.rows, columnSummaries);

  return {
    kpis,
    columnSummaries,
    previewRows: dataset.rows.slice(0, PREVIEW_ROW_COUNT),
    barChartData,
    pieChartData: pieChart.data,
    pieChartColumnName: pieChart.columnName
  };
}

export type CellValue = string | number | null;

export type DataRow = Record<string, CellValue>;

export type SupportedFileType = 'csv' | 'xlsx' | 'xls';

export type ColumnType = 'numeric' | 'categorical' | 'text';

export interface ParsedDataset {
  fileName: string;
  headers: string[];
  rows: DataRow[];
}

export interface KpiMetrics {
  totalRows: number;
  totalColumns: number;
  missingValues: number;
  numericColumns: number;
}

export interface ColumnSummary {
  name: string;
  type: ColumnType;
  missing: number;
  uniqueValues: number;
  sampleValues: string[];
}

export interface ChartDatum {
  label: string;
  value: number;
}

export interface DatasetAnalysis {
  kpis: KpiMetrics;
  columnSummaries: ColumnSummary[];
  previewRows: DataRow[];
  barChartData: ChartDatum[];
  pieChartData: ChartDatum[];
  pieChartColumnName: string | null;
}

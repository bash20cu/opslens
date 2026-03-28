import Papa from 'papaparse';
import type { DataRow, ParsedDataset, SupportedFileType } from './types';

const SUPPORTED_EXTENSIONS: SupportedFileType[] = ['csv', 'xlsx', 'xls'];

export type ParseErrorCode =
  | 'unsupportedFormat'
  | 'csvEmpty'
  | 'csvMissingHeaders'
  | 'csvReadFailed'
  | 'excelNoSheets'
  | 'excelEmpty'
  | 'excelMissingHeaders';

export class DataFileError extends Error {
  constructor(public code: ParseErrorCode) {
    super(code);
    this.name = 'DataFileError';
  }
}

function getFileExtension(fileName: string): SupportedFileType | null {
  const extension = fileName.split('.').pop()?.toLowerCase();

  if (!extension) {
    return null;
  }

  return SUPPORTED_EXTENSIONS.includes(extension as SupportedFileType)
    ? (extension as SupportedFileType)
    : null;
}

function normalizeHeaders(rawHeaders: string[]): string[] {
  return rawHeaders.map((header, index) => {
    const cleanHeader = header?.toString().trim();
    return cleanHeader || `Column ${index + 1}`;
  });
}

function normalizeCellValue(value: unknown): string | number | null {
  if (value === null || value === undefined) {
    return null;
  }

  if (typeof value === 'number') {
    return Number.isFinite(value) ? value : null;
  }

  const text = String(value).trim();
  return text === '' ? null : text;
}

function mapRowsToObjects(headers: string[], rawRows: unknown[][]): DataRow[] {
  return rawRows
    .map((row) => {
      const cells = Array.isArray(row) ? row : [];
      const record: DataRow = {};

      headers.forEach((header, index) => {
        record[header] = normalizeCellValue(cells[index]);
      });

      return record;
    })
    .filter((row) => Object.values(row).some((value) => value !== null));
}

function parseCsvFile(file: File): Promise<ParsedDataset> {
  return new Promise((resolve, reject) => {
    Papa.parse<string[]>(file, {
      skipEmptyLines: true,
      complete: (results) => {
        const rows = results.data;

        if (!rows.length) {
          reject(new DataFileError('csvEmpty'));
          return;
        }

        const [headerRow, ...dataRows] = rows;
        const headers = normalizeHeaders(headerRow ?? []);

        if (!headers.length) {
          reject(new DataFileError('csvMissingHeaders'));
          return;
        }

        resolve({
          fileName: file.name,
          headers,
          rows: mapRowsToObjects(headers, dataRows)
        });
      },
      error: () => {
        reject(new DataFileError('csvReadFailed'));
      }
    });
  });
}

async function parseExcelFile(file: File): Promise<ParsedDataset> {
  // Cargamos xlsx solo cuando hace falta para no inflar el bundle inicial.
  const XLSX = await import('xlsx');
  const buffer = await file.arrayBuffer();
  const workbook = XLSX.read(buffer, { type: 'array' });
  const firstSheetName = workbook.SheetNames[0];

  if (!firstSheetName) {
    throw new DataFileError('excelNoSheets');
  }

  const sheet = workbook.Sheets[firstSheetName];
  const rows = XLSX.utils.sheet_to_json<unknown[]>(sheet, {
    header: 1,
    defval: null
  });

  if (!rows.length) {
    throw new DataFileError('excelEmpty');
  }

  const [headerRow, ...dataRows] = rows;
  const headers = normalizeHeaders((headerRow ?? []).map((cell) => String(cell ?? '').trim()));

  if (!headers.length) {
    throw new DataFileError('excelMissingHeaders');
  }

  return {
    fileName: file.name,
    headers,
    rows: mapRowsToObjects(headers, dataRows)
  };
}

export async function parseDataFile(file: File): Promise<ParsedDataset> {
  const fileType = getFileExtension(file.name);

  if (!fileType) {
    throw new DataFileError('unsupportedFormat');
  }

  if (fileType === 'csv') {
    return parseCsvFile(file);
  }

  return parseExcelFile(file);
}

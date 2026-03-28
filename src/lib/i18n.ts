import type { ColumnType } from './types';

export type Locale = 'en' | 'es' | 'pt';

export interface UiCopy {
  pageTitle: string;
  pageDescription: string;
  brandTag: string;
  heroTitle: string;
  heroDescription: string;
  heroEyebrow: string;
  heroSecondaryText: string;
  uploadButton: string;
  demoButton: string;
  processingButton: string;
  dropzoneTitle: string;
  dropzoneDescription: string;
  dropzoneHint: string;
  dropzoneActive: string;
  successTitle: string;
  successDescription: string;
  languageLabel: string;
  uploadedFileLabel: string;
  clientSideBadge: string;
  fileTypesBadge: string;
  noAuthBadge: string;
  emptyStateTitle: string;
  emptyStateDescription: string;
  emptyRowsTitle: string;
  emptyRowsDescription: string;
  previewTitle: string;
  previewDescription: string;
  summaryTitle: string;
  summaryDescription: string;
  detectedTypeLabel: string;
  missingLabel: string;
  uniqueLabel: string;
  samplesLabel: string;
  noSampleValues: string;
  barChartHeading: string;
  barChartDescription: string;
  pieChartHeading: string;
  pieChartDescriptionWithColumn: (columnName: string) => string;
  pieChartDescriptionEmpty: string;
  emptyBarChart: string;
  emptyPieChart: string;
  kpiTotalRows: string;
  kpiTotalRowsHelp: string;
  kpiTotalColumns: string;
  kpiTotalColumnsHelp: string;
  kpiMissingValues: string;
  kpiMissingValuesHelp: string;
  kpiNumericColumns: string;
  kpiNumericColumnsHelp: string;
  otherLabel: string;
  emptyCellLabel: string;
  columnTypeLabels: Record<ColumnType, string>;
  parseErrors: {
    unsupportedFormat: string;
    csvEmpty: string;
    csvMissingHeaders: string;
    csvReadFailed: string;
    excelNoSheets: string;
    excelEmpty: string;
    excelMissingHeaders: string;
    generic: string;
  };
}

export const DEFAULT_LOCALE: Locale = 'en';

export const localeOptions: Array<{ value: Locale; label: string }> = [
  { value: 'en', label: 'English' },
  { value: 'es', label: 'Español' },
  { value: 'pt', label: 'Português' }
];

export const translations: Record<Locale, UiCopy> = {
  en: {
    pageTitle: 'OpsLens | CSV and Excel dashboard',
    pageDescription:
      'Upload a CSV or Excel file and explore a preview table, KPIs, charts, and a simple column summary in the browser.',
    brandTag: 'OpsLens',
    heroEyebrow: 'Lightweight analytics, instant feedback',
    heroTitle: 'Turn raw spreadsheets into a clean operational dashboard',
    heroDescription:
      'Upload a CSV or Excel file and instantly transform it into KPI cards, charts, and a clear data preview that feels like a real product.',
    heroSecondaryText:
      'Built for quick analysis in the browser with no backend, no database, and no setup friction.',
    uploadButton: 'Upload file',
    demoButton: 'Try demo dataset',
    processingButton: 'Processing file...',
    dropzoneTitle: 'Drop your file here',
    dropzoneDescription: 'Drag and drop a CSV or Excel file, or click to browse from your computer.',
    dropzoneHint: 'Supports .csv, .xlsx, and .xls',
    dropzoneActive: 'Release to upload your file',
    successTitle: 'File ready',
    successDescription: 'Your dataset was processed successfully and the dashboard is now available below.',
    languageLabel: 'Language',
    uploadedFileLabel: 'Uploaded file',
    clientSideBadge: 'Client-side',
    fileTypesBadge: 'CSV / XLSX / XLS',
    noAuthBadge: 'No authentication',
    emptyStateTitle: 'No data loaded yet',
    emptyStateDescription:
      'Select a .csv, .xlsx, or .xls file to see a quick preview of the dataset and a lightweight analysis.',
    emptyRowsTitle: 'The file has no data rows',
    emptyRowsDescription:
      'We detected the columns, but there are no useful records to show in the table or charts.',
    previewTitle: 'Data preview',
    previewDescription: 'Showing the first 10 rows from the uploaded file.',
    summaryTitle: 'Column summary',
    summaryDescription: 'Basic type detection, missing values, and sample values.',
    detectedTypeLabel: 'Detected type',
    missingLabel: 'Missing',
    uniqueLabel: 'Unique',
    samplesLabel: 'Samples',
    noSampleValues: 'No sample values available',
    barChartHeading: 'Bar chart',
    barChartDescription: 'Average value by numeric column',
    pieChartHeading: 'Pie chart',
    pieChartDescriptionWithColumn: (columnName) => `Distribution of ${columnName}`,
    pieChartDescriptionEmpty: 'No categorical columns available for this chart',
    emptyBarChart: 'There is not enough numeric data to build this chart.',
    emptyPieChart: 'No useful categorical column was detected for this visualization.',
    kpiTotalRows: 'Total rows',
    kpiTotalRowsHelp: 'Number of records loaded.',
    kpiTotalColumns: 'Total columns',
    kpiTotalColumnsHelp: 'Columns detected in the file.',
    kpiMissingValues: 'Missing values',
    kpiMissingValuesHelp: 'Cells with empty or missing content.',
    kpiNumericColumns: 'Numeric columns',
    kpiNumericColumnsHelp: 'Columns suitable for metrics and charts.',
    otherLabel: 'Other',
    emptyCellLabel: 'Empty',
    columnTypeLabels: {
      numeric: 'Numeric',
      categorical: 'Categorical',
      text: 'Text'
    },
    parseErrors: {
      unsupportedFormat: 'Unsupported format. Please upload a .csv, .xlsx, or .xls file.',
      csvEmpty: 'The CSV file does not contain any rows.',
      csvMissingHeaders: 'We could not detect columns in the CSV file.',
      csvReadFailed: 'We could not read the CSV file.',
      excelNoSheets: 'The Excel file does not contain any sheets.',
      excelEmpty: 'The Excel sheet is empty.',
      excelMissingHeaders: 'We could not detect columns in the Excel file.',
      generic: 'We could not process the uploaded file.'
    }
  },
  es: {
    pageTitle: 'OpsLens | Dashboard de archivos CSV y Excel',
    pageDescription:
      'Carga un archivo CSV o Excel y explora una vista previa, KPIs, gráficas y un resumen simple de columnas desde el navegador.',
    brandTag: 'OpsLens',
    heroEyebrow: 'Analítica ligera, feedback inmediato',
    heroTitle: 'Convierte hojas crudas en un dashboard operativo claro',
    heroDescription:
      'Sube un archivo CSV o Excel y transfórmalo al instante en KPIs, gráficas y una vista previa clara con sensación de producto real.',
    heroSecondaryText:
      'Pensado para análisis rápidos en el navegador, sin backend, sin base de datos y sin fricción de configuración.',
    uploadButton: 'Subir archivo',
    demoButton: 'Probar dataset demo',
    processingButton: 'Procesando archivo...',
    dropzoneTitle: 'Suelta tu archivo aquí',
    dropzoneDescription: 'Arrastra un archivo CSV o Excel, o haz clic para buscarlo en tu computadora.',
    dropzoneHint: 'Soporta .csv, .xlsx y .xls',
    dropzoneActive: 'Suelta para cargar tu archivo',
    successTitle: 'Archivo listo',
    successDescription: 'Tu dataset se procesó correctamente y el dashboard ya está disponible más abajo.',
    languageLabel: 'Idioma',
    uploadedFileLabel: 'Archivo cargado',
    clientSideBadge: 'Cliente-side',
    fileTypesBadge: 'CSV / XLSX / XLS',
    noAuthBadge: 'Sin autenticación',
    emptyStateTitle: 'Todavía no hay datos cargados',
    emptyStateDescription:
      'Selecciona un archivo .csv, .xlsx o .xls para ver una vista previa del dataset y un análisis rápido.',
    emptyRowsTitle: 'El archivo no tiene filas con datos',
    emptyRowsDescription:
      'Pudimos leer las columnas, pero no encontramos registros útiles para mostrar en la tabla o en las gráficas.',
    previewTitle: 'Vista previa',
    previewDescription: 'Mostrando las primeras 10 filas del archivo.',
    summaryTitle: 'Resumen de columnas',
    summaryDescription: 'Detección básica de tipo, faltantes y ejemplos.',
    detectedTypeLabel: 'Tipo detectado',
    missingLabel: 'Faltantes',
    uniqueLabel: 'Únicos',
    samplesLabel: 'Ejemplos',
    noSampleValues: 'Sin valores disponibles',
    barChartHeading: 'Gráfica de barras',
    barChartDescription: 'Promedio por columna numérica',
    pieChartHeading: 'Gráfica circular',
    pieChartDescriptionWithColumn: (columnName) => `Distribución de ${columnName}`,
    pieChartDescriptionEmpty: 'No hay columnas categóricas para esta gráfica',
    emptyBarChart: 'No hay suficientes datos numéricos para construir esta gráfica.',
    emptyPieChart: 'No se detectó una columna categórica útil para esta visualización.',
    kpiTotalRows: 'Total de filas',
    kpiTotalRowsHelp: 'Cantidad de registros cargados.',
    kpiTotalColumns: 'Total de columnas',
    kpiTotalColumnsHelp: 'Columnas detectadas en el archivo.',
    kpiMissingValues: 'Valores faltantes',
    kpiMissingValuesHelp: 'Celdas vacías o sin contenido.',
    kpiNumericColumns: 'Columnas numéricas',
    kpiNumericColumnsHelp: 'Columnas aptas para métricas y charts.',
    otherLabel: 'Otros',
    emptyCellLabel: 'Vacío',
    columnTypeLabels: {
      numeric: 'Numérica',
      categorical: 'Categórica',
      text: 'Texto'
    },
    parseErrors: {
      unsupportedFormat: 'Formato no soportado. Sube un archivo .csv, .xlsx o .xls.',
      csvEmpty: 'El archivo CSV no contiene filas.',
      csvMissingHeaders: 'No se pudieron detectar columnas en el CSV.',
      csvReadFailed: 'No se pudo leer el archivo CSV.',
      excelNoSheets: 'El archivo Excel no contiene hojas.',
      excelEmpty: 'La hoja de Excel está vacía.',
      excelMissingHeaders: 'No se pudieron detectar columnas en el archivo Excel.',
      generic: 'No se pudo procesar el archivo cargado.'
    }
  },
  pt: {
    pageTitle: 'OpsLens | Painel para CSV e Excel',
    pageDescription:
      'Envie um arquivo CSV ou Excel e explore uma prévia, KPIs, gráficos e um resumo simples das colunas no navegador.',
    brandTag: 'OpsLens',
    heroEyebrow: 'Analytics leve, feedback imediato',
    heroTitle: 'Transforme planilhas brutas em um dashboard operacional claro',
    heroDescription:
      'Envie um arquivo CSV ou Excel e transforme-o instantaneamente em KPIs, gráficos e uma prévia clara com cara de produto de verdade.',
    heroSecondaryText:
      'Feito para análises rápidas no navegador, sem backend, sem banco de dados e sem atrito de configuração.',
    uploadButton: 'Enviar arquivo',
    demoButton: 'Testar dataset demo',
    processingButton: 'Processando arquivo...',
    dropzoneTitle: 'Solte seu arquivo aqui',
    dropzoneDescription: 'Arraste um arquivo CSV ou Excel, ou clique para procurá-lo no seu computador.',
    dropzoneHint: 'Suporta .csv, .xlsx e .xls',
    dropzoneActive: 'Solte para enviar seu arquivo',
    successTitle: 'Arquivo pronto',
    successDescription: 'Seu dataset foi processado com sucesso e o dashboard já está disponível abaixo.',
    languageLabel: 'Idioma',
    uploadedFileLabel: 'Arquivo enviado',
    clientSideBadge: 'Client-side',
    fileTypesBadge: 'CSV / XLSX / XLS',
    noAuthBadge: 'Sem autenticação',
    emptyStateTitle: 'Nenhum dado carregado ainda',
    emptyStateDescription:
      'Selecione um arquivo .csv, .xlsx ou .xls para ver uma prévia rápida do dataset e uma análise leve.',
    emptyRowsTitle: 'O arquivo não tem linhas com dados',
    emptyRowsDescription:
      'Detectamos as colunas, mas não encontramos registros úteis para mostrar na tabela ou nos gráficos.',
    previewTitle: 'Prévia dos dados',
    previewDescription: 'Mostrando as primeiras 10 linhas do arquivo enviado.',
    summaryTitle: 'Resumo das colunas',
    summaryDescription: 'Detecção básica de tipo, valores ausentes e exemplos.',
    detectedTypeLabel: 'Tipo detectado',
    missingLabel: 'Ausentes',
    uniqueLabel: 'Únicos',
    samplesLabel: 'Exemplos',
    noSampleValues: 'Nenhum valor de exemplo disponível',
    barChartHeading: 'Gráfico de barras',
    barChartDescription: 'Média por coluna numérica',
    pieChartHeading: 'Gráfico de pizza',
    pieChartDescriptionWithColumn: (columnName) => `Distribuição de ${columnName}`,
    pieChartDescriptionEmpty: 'Nenhuma coluna categórica disponível para este gráfico',
    emptyBarChart: 'Não há dados numéricos suficientes para construir este gráfico.',
    emptyPieChart: 'Nenhuma coluna categórica útil foi detectada para esta visualização.',
    kpiTotalRows: 'Total de linhas',
    kpiTotalRowsHelp: 'Quantidade de registros carregados.',
    kpiTotalColumns: 'Total de colunas',
    kpiTotalColumnsHelp: 'Colunas detectadas no arquivo.',
    kpiMissingValues: 'Valores ausentes',
    kpiMissingValuesHelp: 'Células vazias ou sem conteúdo.',
    kpiNumericColumns: 'Colunas numéricas',
    kpiNumericColumnsHelp: 'Colunas adequadas para métricas e gráficos.',
    otherLabel: 'Outros',
    emptyCellLabel: 'Vazio',
    columnTypeLabels: {
      numeric: 'Numérica',
      categorical: 'Categórica',
      text: 'Texto'
    },
    parseErrors: {
      unsupportedFormat: 'Formato não suportado. Envie um arquivo .csv, .xlsx ou .xls.',
      csvEmpty: 'O arquivo CSV não contém linhas.',
      csvMissingHeaders: 'Não foi possível detectar colunas no arquivo CSV.',
      csvReadFailed: 'Não foi possível ler o arquivo CSV.',
      excelNoSheets: 'O arquivo Excel não contém planilhas.',
      excelEmpty: 'A planilha do Excel está vazia.',
      excelMissingHeaders: 'Não foi possível detectar colunas no arquivo Excel.',
      generic: 'Não foi possível processar o arquivo enviado.'
    }
  }
};

export function getUiCopy(locale: Locale): UiCopy {
  return translations[locale] ?? translations[DEFAULT_LOCALE];
}

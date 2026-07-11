export interface ParsedCsvData {
  headers: string[];
  rows: Record<string, unknown>[];
  totalRows: number;
  totalColumns: number;
}

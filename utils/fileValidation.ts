export const MAX_FILE_SIZE_MB = 10;
export const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024;

export interface ValidationResult {
  isValid: boolean;
  error?: string;
}

export function validateCsvFile(file: File): ValidationResult {
  if (!file) {
    return { isValid: false, error: 'No file provided.' };
  }

  const isCsvExtension = file.name.toLowerCase().endsWith('.csv');
  const isCsvMimeType = file.type === 'text/csv' || file.type === 'application/vnd.ms-excel';

  if (!isCsvExtension && !isCsvMimeType) {
    return { isValid: false, error: 'Only CSV files are allowed.' };
  }

  if (file.size > MAX_FILE_SIZE_BYTES) {
    return { isValid: false, error: `File size exceeds the ${MAX_FILE_SIZE_MB}MB limit.` };
  }

  return { isValid: true };
}

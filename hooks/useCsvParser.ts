import { useState, useCallback } from 'react';
import Papa from 'papaparse';
import toast from 'react-hot-toast';
import { ParsedCsvData } from '@/utils/csvHelpers';

export function useCsvParser() {
  const [parsedData, setParsedData] = useState<ParsedCsvData | null>(null);
  const [isParsing, setIsParsing] = useState(false);

  const parseCsv = useCallback((file: File) => {
    setIsParsing(true);
    setParsedData(null); // Reset previous

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        setIsParsing(false);
        
        if (results.errors.length > 0) {
          // If there are errors, show the first one
          toast.error(`Parsing error: ${results.errors[0].message}`);
          return;
        }

        if (results.data.length === 0) {
          toast.error('The uploaded CSV file is empty.');
          return;
        }

        const headers = results.meta.fields || [];
        const rows = results.data as Record<string, unknown>[];

        setParsedData({
          headers,
          rows,
          totalRows: rows.length,
          totalColumns: headers.length,
        });
      },
      error: (error) => {
        setIsParsing(false);
        toast.error(`File read error: ${error.message}`);
      }
    });
  }, []);

  const resetParser = useCallback(() => {
    setParsedData(null);
    setIsParsing(false);
  }, []);

  return {
    parsedData,
    isParsing,
    parseCsv,
    resetParser,
  };
}

import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { ParsedCsvData } from '@/utils/csvHelpers';
import { PreviewHeader } from './PreviewHeader';
import { FileMetadata } from './FileMetadata';
import { CSVTable } from './CSVTable';

interface CSVPreviewProps {
  fileName: string;
  fileSize: number;
  parsedData: ParsedCsvData;
}

export function CSVPreview({ fileName, fileSize, parsedData }: CSVPreviewProps) {
  return (
    <Card className="w-full max-w-5xl mx-auto shadow-sm border-neutral-200 mt-8">
      <CardContent className="p-6">
        <PreviewHeader />
        <FileMetadata 
          fileName={fileName} 
          fileSize={fileSize} 
          parsedData={parsedData} 
        />
        <CSVTable parsedData={parsedData} />
      </CardContent>
    </Card>
  );
}

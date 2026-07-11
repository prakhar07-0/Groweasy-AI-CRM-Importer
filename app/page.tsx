'use client';

import React, { useState } from 'react';
import { UploadHeader } from '@/components/Upload/UploadHeader';
import { UploadCard } from '@/components/Upload/UploadCard';
import { CSVPreview } from '@/components/Preview/CSVPreview';
import { ParsedCsvData } from '@/utils/csvHelpers';

export default function Home() {
  const [parsedData, setParsedData] = useState<ParsedCsvData | null>(null);
  const [file, setFile] = useState<File | null>(null);

  const handleParsedDataChange = (data: ParsedCsvData | null, currentFile: File | null) => {
    setParsedData(data);
    setFile(currentFile);
  };

  return (
    <main className="flex-1 flex flex-col items-center justify-center p-4 md:p-8">
      <div className="w-full max-w-4xl mx-auto py-12">
        <UploadHeader />
        <UploadCard onParsedDataChange={handleParsedDataChange} />
        {parsedData && file && (
          <CSVPreview 
            fileName={file.name} 
            fileSize={file.size} 
            parsedData={parsedData} 
          />
        )}
      </div>
    </main>
  );
}

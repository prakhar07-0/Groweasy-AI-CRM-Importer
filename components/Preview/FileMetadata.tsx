import React from 'react';
import { ParsedCsvData } from '@/utils/csvHelpers';
import { FileText, Database, Columns } from 'lucide-react';

interface FileMetadataProps {
  fileName: string;
  fileSize: number;
  parsedData: ParsedCsvData;
}

export function FileMetadata({ fileName, fileSize, parsedData }: FileMetadataProps) {
  const formatBytes = (bytes: number, decimals = 2) => {
    if (bytes === 0) return '0 KB';
    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    
    const kb = bytes / k;
    if (kb < k) {
      return `${parseFloat(kb.toFixed(dm))} KB`;
    }
    
    const sizes = ['KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(kb) / Math.log(k));
    
    return `${parseFloat((kb / Math.pow(k, i)).toFixed(dm))} ${sizes[i]}`;
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
      <div className="bg-neutral-50 rounded-xl p-4 border border-neutral-100 flex flex-col justify-center items-start">
        <div className="flex items-center space-x-2 text-neutral-500 mb-1">
          <FileText className="w-4 h-4" />
          <span className="text-xs uppercase font-medium tracking-wider">File Details</span>
        </div>
        <p className="text-sm font-medium text-neutral-900 truncate w-full">{fileName}</p>
        <p className="text-xs text-neutral-500">{formatBytes(fileSize)}</p>
      </div>

      <div className="bg-neutral-50 rounded-xl p-4 border border-neutral-100 flex flex-col justify-center items-start">
        <div className="flex items-center space-x-2 text-neutral-500 mb-1">
          <Database className="w-4 h-4" />
          <span className="text-xs uppercase font-medium tracking-wider">Total Rows</span>
        </div>
        <p className="text-lg font-semibold text-neutral-900">{parsedData.totalRows}</p>
      </div>

      <div className="bg-neutral-50 rounded-xl p-4 border border-neutral-100 flex flex-col justify-center items-start">
        <div className="flex items-center space-x-2 text-neutral-500 mb-1">
          <Columns className="w-4 h-4" />
          <span className="text-xs uppercase font-medium tracking-wider">Total Columns</span>
        </div>
        <p className="text-lg font-semibold text-neutral-900">{parsedData.totalColumns}</p>
      </div>
    </div>
  );
}

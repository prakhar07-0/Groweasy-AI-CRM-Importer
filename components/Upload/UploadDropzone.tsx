import React from 'react';
import { useDropzone, FileRejection } from 'react-dropzone';
import { UploadCloud } from 'lucide-react';
import { MAX_FILE_SIZE_MB } from '@/utils/fileValidation';

interface UploadDropzoneProps {
  onDrop: (acceptedFiles: File[], rejectedFiles: FileRejection[]) => void;
}

export function UploadDropzone({ onDrop }: UploadDropzoneProps) {
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'text/csv': ['.csv'],
      'application/vnd.ms-excel': ['.csv']
    },
    maxSize: MAX_FILE_SIZE_MB * 1024 * 1024,
    multiple: false
  });

  return (
    <div
      {...getRootProps()}
      className={`border-2 border-dashed rounded-xl p-10 flex flex-col items-center justify-center text-center cursor-pointer transition-colors ${
        isDragActive
          ? 'border-neutral-800 bg-neutral-50'
          : 'border-neutral-200 hover:border-neutral-300 hover:bg-neutral-50'
      }`}
    >
      <input {...getInputProps()} />
      <div className="bg-neutral-100 p-3 rounded-full mb-4">
        <UploadCloud className="w-6 h-6 text-neutral-600" />
      </div>
      <p className="text-sm font-semibold text-neutral-900 mb-1">
        Drag & Drop your CSV here
      </p>
      <p className="text-sm text-neutral-500 mb-4">or click to browse</p>
      
      <div className="flex items-center space-x-4 text-xs text-neutral-400">
        <span>CSV only</span>
        <span>&bull;</span>
        <span>{MAX_FILE_SIZE_MB} MB max</span>
      </div>
    </div>
  );
}

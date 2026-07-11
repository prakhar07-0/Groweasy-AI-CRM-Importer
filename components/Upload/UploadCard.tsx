'use client';

import React, { useEffect, useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useCsvUpload } from '@/hooks/useCsvUpload';
import { useCsvParser } from '@/hooks/useCsvParser';
import { UploadDropzone } from './UploadDropzone';
import { SelectedFile } from './SelectedFile';
import { ParsedCsvData } from '@/utils/csvHelpers';
import axios from 'axios';
import { Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';

interface UploadCardProps {
  onParsedDataChange: (data: ParsedCsvData | null, file: File | null) => void;
}

export function UploadCard({ onParsedDataChange }: UploadCardProps) {
  const { file, handleDrop, removeFile } = useCsvUpload();
  const { parsedData, isParsing, parseCsv, resetParser } = useCsvParser();

  const [lastParsedFile, setLastParsedFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  useEffect(() => {
    if (file && file !== lastParsedFile && !isParsing) {
      setLastParsedFile(file);
      parseCsv(file);
    }
  }, [file, isParsing, parseCsv, lastParsedFile]);

  useEffect(() => {
    onParsedDataChange(parsedData, file);
  }, [parsedData, file, onParsedDataChange]);

  const handleRemove = () => {
    removeFile();
    resetParser();
    setLastParsedFile(null);
  };

  const handleImport = async () => {
    if (!file) return;

    setIsUploading(true);
    try {
      const formData = new FormData();
      formData.append('file', file);

      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/api/import`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        }
      );

      console.log('Backend Response:', response.data);
      toast.success('File uploaded successfully! Check console for backend response.');
    } catch (error: any) {
      console.error('Upload error:', error);
      toast.error(error.response?.data?.error || 'Failed to upload file to backend');
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <Card className="w-full max-w-2xl mx-auto shadow-sm border-neutral-200">
      <CardContent className="p-6">
        <div className="mb-6">
          {!file ? (
            <UploadDropzone onDrop={handleDrop} />
          ) : (
            <SelectedFile file={file} onRemove={handleRemove} />
          )}
        </div>

        <div className="flex justify-end">
          <Button
            size="lg"
            className="w-full sm:w-auto"
            disabled={!parsedData || isParsing || isUploading}
            onClick={handleImport}
          >
            {isUploading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Uploading...
              </>
            ) : isParsing ? (
              'Parsing...'
            ) : (
              'Confirm Import'
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

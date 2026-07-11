import { useState, useCallback } from 'react';
import toast from 'react-hot-toast';
import { validateCsvFile } from '@/utils/fileValidation';
import { FileRejection } from 'react-dropzone';

export function useCsvUpload() {
  const [file, setFile] = useState<File | null>(null);

  const handleDrop = useCallback((acceptedFiles: File[], rejectedFiles: FileRejection[]) => {
    if (rejectedFiles.length > 0) {
      toast.error('Only CSV files are allowed.');
      return;
    }

    const selected = acceptedFiles[0];
    if (selected) {
      const validation = validateCsvFile(selected);
      if (!validation.isValid) {
        toast.error(validation.error || 'Invalid file');
        return;
      }

      setFile(selected);
      toast.success('File attached successfully');
    }
  }, []);

  const removeFile = useCallback(() => {
    setFile(null);
  }, []);

  return {
    file,
    handleDrop,
    removeFile,
  };
}

import React from 'react';
import { FileText, X } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface SelectedFileProps {
  file: File;
  onRemove: () => void;
}

export function SelectedFile({ file, onRemove }: SelectedFileProps) {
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
    <div className="border border-neutral-200 rounded-xl p-4 flex items-center justify-between bg-white shadow-sm">
      <div className="flex items-center space-x-4 overflow-hidden">
        <div className="bg-emerald-50 p-3 rounded-lg flex-shrink-0">
          <FileText className="w-6 h-6 text-emerald-600" />
        </div>
        
        <div className="flex flex-col min-w-0">
          <span className="text-sm font-medium text-neutral-900 truncate">
            {file.name}
          </span>
          <span className="text-xs text-neutral-500">
            {formatBytes(file.size)}
          </span>
        </div>
      </div>
      
      <div className="flex items-center space-x-4 flex-shrink-0">
        <Badge variant="secondary" className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100 border-none">
          Ready
        </Badge>
        <Button
          variant="ghost"
          size="icon"
          className="text-neutral-400 hover:text-neutral-600 hover:bg-neutral-100 rounded-full h-8 w-8"
          onClick={onRemove}
          aria-label="Remove file"
        >
          <X className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}

import { Badge } from '@/components/ui/badge';

export function PreviewHeader() {
  return (
    <div className="mb-6">
      <div className="flex items-center space-x-3 mb-1">
        <h2 className="text-xl font-bold tracking-tight text-neutral-900">
          Preview
        </h2>
        <Badge variant="secondary" className="bg-neutral-100 text-neutral-600 hover:bg-neutral-100 font-medium border-none shadow-none">
          First 20 Rows
        </Badge>
      </div>
      <p className="text-sm text-neutral-500">
        Review the extracted data from your CSV before continuing.
      </p>
    </div>
  );
}

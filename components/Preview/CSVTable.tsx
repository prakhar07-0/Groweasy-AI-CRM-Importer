import React, { useMemo } from 'react';
import { ParsedCsvData } from '@/utils/csvHelpers';
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  createColumnHelper,
} from '@tanstack/react-table';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { ScrollArea } from '@/components/ui/scroll-area';

interface CSVTableProps {
  parsedData: ParsedCsvData;
}

export function CSVTable({ parsedData }: CSVTableProps) {
  const data = useMemo(() => parsedData.rows.slice(0, 20), [parsedData.rows]);
  
  const columns = useMemo(() => {
    const helper = createColumnHelper<Record<string, unknown>>();
    return parsedData.headers.map((header) => 
      helper.accessor(header, {
        header: () => header,
        cell: info => {
          const val = info.getValue();
          return val !== null && val !== undefined ? String(val) : '';
        },
      })
    );
  }, [parsedData.headers]);

  // eslint-disable-next-line react-hooks/incompatible-library
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div className="rounded-xl border border-neutral-200 overflow-hidden bg-white shadow-sm">
      <ScrollArea className="h-[400px] w-full relative">
        <Table>
          <TableHeader className="sticky top-0 bg-neutral-50 z-10 shadow-sm">
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id} className="hover:bg-transparent">
                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id} className="font-semibold text-neutral-900 whitespace-nowrap min-w-[150px]">
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                  className="even:bg-neutral-50/50 hover:bg-neutral-100 transition-colors"
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id} className="whitespace-nowrap text-neutral-700 truncate max-w-[300px]">
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={columns.length} className="h-24 text-center">
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </ScrollArea>
      {parsedData.totalRows > 20 && (
        <div className="bg-neutral-50 border-t border-neutral-200 p-3 text-center text-xs text-neutral-500">
          Showing 20 of {parsedData.totalRows} rows
        </div>
      )}
    </div>
  );
}

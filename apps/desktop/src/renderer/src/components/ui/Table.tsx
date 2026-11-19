import React from 'react';

export interface Column<T> {
  header: string;
  accessor?: keyof T | ((item: T) => React.ReactNode);
  render?: (item: T) => React.ReactNode;
  align?: 'left' | 'center' | 'right';
  className?: string;
}

export interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  keyExtractor: (item: T) => string;
  isLoading?: boolean;
  emptyMessage?: string;
  className?: string;
}

export function DataTable<T>({
  columns,
  data,
  keyExtractor,
  isLoading = false,
  emptyMessage = 'No records found.',
  className = ''
}: DataTableProps<T>) {
  if (isLoading) {
    return (
      <div className="py-12 text-center text-xs text-qbgray-muted flex flex-col items-center gap-2">
        <svg className="animate-spin h-5 w-5 text-gold" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
        </svg>
        <span>Loading records...</span>
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div className="py-12 text-center text-xs text-qbgray-muted border border-dashed border-gray-300 rounded-lg bg-gray-50/50">
        {emptyMessage}
      </div>
    );
  }

  const alignStyles = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right'
  };

  return (
    <div className={`overflow-x-auto rounded border border-qbgray-border bg-white shadow-sm ${className}`}>
      <table className="w-full text-xs text-left">
        <thead className="bg-[#FAFAFA] border-b border-qbgray-border text-charcoal-800 font-bold uppercase tracking-wider text-[10px]">
          <tr>
            {columns.map((col, idx) => (
              <th
                key={idx}
                className={`py-2.5 px-3.5 ${alignStyles[col.align || 'left']} ${col.className || ''}`}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-qbgray-border">
          {data.map((item) => (
            <tr
              key={keyExtractor(item)}
              className="hover:bg-amber-50/20 transition-colors"
            >
              {columns.map((col, cIdx) => {
                let cellContent: React.ReactNode = null;
                if (col.render) {
                  cellContent = col.render(item);
                } else if (typeof col.accessor === 'function') {
                  cellContent = col.accessor(item);
                } else if (col.accessor) {
                  cellContent = String(item[col.accessor] ?? '');
                }

                return (
                  <td
                    key={cIdx}
                    className={`py-2.5 px-3.5 text-gray-800 ${alignStyles[col.align || 'left']} ${col.className || ''}`}
                  >
                    {cellContent}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export default DataTable;

import React, { useState } from 'react';
import { ChevronUp, ChevronDown, ArrowUpDown } from 'lucide-react';

export const EnterpriseTable = ({
  headers = [],
  data = [],
  onRowClick,
  className = '',
}) => {
  const [sortField, setSortField] = useState('');
  const [sortOrder, setSortOrder] = useState('asc');

  const handleSort = (field) => {
    if (!field) return;
    const order = sortField === field && sortOrder === 'asc' ? 'desc' : 'asc';
    setSortField(field);
    setSortOrder(order);
  };

  // Internal Sorting logic
  const sortedData = React.useMemo(() => {
    if (!sortField) return data;
    
    return [...data].sort((a, b) => {
      let valA = a[sortField];
      let valB = b[sortField];

      // Handle numbers or strings
      if (typeof valA === 'string') {
        return sortOrder === 'asc' 
          ? valA.localeCompare(valB) 
          : valB.localeCompare(valA);
      } else {
        return sortOrder === 'asc' 
          ? (valA > valB ? 1 : -1) 
          : (valA < valB ? 1 : -1);
      }
    });
  }, [data, sortField, sortOrder]);

  return (
    <div className={`overflow-x-auto border border-gray-200 rounded-md bg-white shadow-sm ${className}`}>
      <table className="w-full border-collapse text-left text-sm font-sans">
        
        {/* Table Head */}
        <thead className="bg-gray-50 border-b border-gray-200 text-xs font-bold text-gray-400 uppercase tracking-wider">
          <tr>
            {headers.map((header) => {
              const isSorted = sortField === header.key;
              return (
                <th
                  key={header.key}
                  onClick={() => header.sortable && handleSort(header.key)}
                  className={`px-4 py-3 select-none ${header.sortable ? 'cursor-pointer hover:bg-gray-100 hover:text-gray-700' : ''}`}
                >
                  <div className="flex items-center gap-1.5">
                    <span>{header.label}</span>
                    {header.sortable && (
                      <span className="text-gray-400">
                        {isSorted ? (
                          sortOrder === 'asc' ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />
                        ) : (
                          <ArrowUpDown className="h-3 w-3" />
                        )}
                      </span>
                    )}
                  </div>
                </th>
              );
            })}
          </tr>
        </thead>

        {/* Table Body */}
        <tbody className="divide-y divide-gray-200 text-gray-700">
          {sortedData.length > 0 ? (
            sortedData.map((row, idx) => (
              <tr
                key={row.id || idx}
                onClick={() => onRowClick && onRowClick(row)}
                className={`transition-colors ${onRowClick ? 'cursor-pointer hover:bg-slate-50' : 'hover:bg-slate-50/50'}`}
              >
                {headers.map((header) => (
                  <td key={header.key} className="px-4 py-3 font-medium text-gray-600">
                    {header.render ? header.render(row) : row[header.key]}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={headers.length} className="px-4 py-8 text-center text-gray-400 font-medium">
                No records found matching filters.
              </td>
            </tr>
          )}
        </tbody>

      </table>
    </div>
  );
};

export default EnterpriseTable;

import type { ReactNode } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export type Column<T> = {
  header: ReactNode;
  cell: (row: T) => ReactNode;
  className?: string; // width of the column
};

type DataTableProps<T> = {
  columns: Column<T>[];
  data: T[];
  getRowKey: (row: T) => string;
  isLoading?: boolean;
  error?: Error | null;
  emptyMessage?: string;
  grayHeader?: boolean;
};

function DataTable<T>({
  columns,
  data,
  getRowKey,
  isLoading,
  error,
  emptyMessage = "No data found",
  grayHeader,
}: DataTableProps<T>) {
  const message = isLoading
    ? "Loading..."
    : error
      ? error.message
      : data.length === 0
        ? emptyMessage
        : null;

  return (
    <Table className="table-fixed font-mono">
      <TableHeader className={grayHeader ? "bg-gray-200 " : "bg-blue-600"}>
        <TableRow className="hover:bg-transparent">
          {columns.map((column, i) => (
            <TableHead
              key={i}
              className={`h-9 px-4 ${grayHeader ? "text-gray-800" : "text-white"} font-medium ${column.className ?? ""}`}
            >
              {column.header}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>

      <TableBody>
        {message ? (
          <TableRow>
            <TableCell
              colSpan={columns.length}
              className={`p-4 ${error ? "text-red-600" : ""}`}
            >
              {message}
            </TableCell>
          </TableRow>
        ) : (
          data.map((row) => (
            <TableRow
              key={getRowKey(row)}
              className="border-gray-100 hover:bg-gray-50 bg-white"
            >
              {columns.map((column, i) => (
                <TableCell key={i} className="px-4 py-2.5 whitespace-normal">
                  {column.cell(row)}
                </TableCell>
              ))}
            </TableRow>
          ))
        )}
      </TableBody>
    </Table>
  );
}

export default DataTable;

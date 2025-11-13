"use client"

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

type TableComponentProps = {
  data: Array<Record<string, any>>
  compact?: boolean
}

export function TableComponent({ data, compact = false }: TableComponentProps) {
  if (!data || data.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        <p className="text-sm">No hay datos disponibles</p>
      </div>
    )
  }

  // Get column headers from the first data item
  const columns = Object.keys(data[0])

  // Format column headers (capitalize first letter)
  const formatHeader = (key: string) => {
    return key.charAt(0).toUpperCase() + key.slice(1)
  }

  return (
    <div
      className={`w-full ${compact ? "max-h-[300px]" : "max-h-[500px]"} overflow-auto rounded-lg border border-border`}
    >
      <Table>
        <TableHeader className="sticky top-0 bg-muted/80 backdrop-blur-sm z-10">
          <TableRow>
            {columns.map((column) => (
              <TableHead key={column} className={`${compact ? "text-xs py-2" : "text-sm py-3"} font-semibold`}>
                {formatHeader(column)}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((row, rowIndex) => (
            <TableRow key={rowIndex} className="hover:bg-muted/50 transition-colors">
              {columns.map((column) => (
                <TableCell key={column} className={compact ? "text-xs py-2" : "text-sm py-3"}>
                  {row[column]}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

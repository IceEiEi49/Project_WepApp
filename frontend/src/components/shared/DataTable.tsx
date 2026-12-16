
import type { ReactNode } from 'react'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'

import Loading from '@/components/shared/Loading'
import EmptyState from '@/components/shared/EmptyState'

export type DataTableColumn<T> = {
  key: string
  header: string
  render: (row: T) => ReactNode
  className?: string
}

type DataTableProps<T> = {
  columns: DataTableColumn<T>[]
  data: T[]
  getRowKey: (row: T) => string | number
  isLoading?: boolean
  emptyTitle?: string
  emptyDescription?: string
}

export default function DataTable<T>({
  columns,
  data,
  getRowKey,
  isLoading = false,
  emptyTitle = 'ไม่พบข้อมูล',
  emptyDescription = 'ยังไม่มีรายการข้อมูลในระบบ',
}: DataTableProps<T>) {
  return (
    <div className="w-full overflow-hidden rounded-xl border border-border bg-card">

      <div className="overflow-x-auto">
        <Table>

          {/* หัวตาราง */}
          <TableHeader className="bg-muted">
            <TableRow>
              {columns.map((column) => (
                <TableHead
                  key={column.key}
                  className={column.className}
                >
                  {column.header}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>

          {/* ข้อมูลภายในตาราง */}
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={columns.length}>
                  <Loading />
                </TableCell>
              </TableRow>
            ) : data.length === 0 ? (
              <TableRow>
                <TableCell colSpan={columns.length}>
                  <EmptyState
                    title={emptyTitle}
                    description={emptyDescription}
                  />
                </TableCell>
              </TableRow>
            ) : (
              data.map((row) => (
                <TableRow key={getRowKey(row)}>
                  {columns.map((column) => (
                    <TableCell
                      key={column.key}
                      className={column.className}
                    >
                      {column.render(row)}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            )}
          </TableBody>

        </Table>
      </div>

    </div>
  )
}

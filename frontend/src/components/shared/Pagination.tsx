
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

type PaginationProps = {
  currentPage: number
  pageSize: number
  totalItems: number
  onPageChange: (page: number) => void
}

export default function Pagination({
  currentPage,
  pageSize,
  totalItems,
  onPageChange,
}: PaginationProps) {
  const totalPages = Math.max(
    1,
    Math.ceil(totalItems / pageSize)
  )

  const startItem =
    totalItems === 0 ? 0 : (currentPage - 1) * pageSize + 1

  const endItem = Math.min(
    currentPage * pageSize,
    totalItems
  )

  const firstPage = Math.max(
    1,
    Math.min(currentPage - 2, totalPages - 4)
  )

  const pages = Array.from(
    { length: Math.min(5, totalPages) },
    (_, index) => firstPage + index
  )

  return (
    <div className="flex flex-col items-center justify-between gap-4 py-4 sm:flex-row">

      {/* จำนวนรายการ */}
      <p className="text-sm text-muted-foreground">
        แสดง {startItem}–{endItem} จาก {totalItems} รายการ
      </p>

      {/* ปุ่มเปลี่ยนหน้า */}
      <nav
        aria-label="การแบ่งหน้า"
        className="flex flex-wrap items-center justify-center gap-1"
      >

        {/* หน้าก่อนหน้า */}
        <Button
          type="button"
          variant="outline"
          size="icon"
          aria-label="หน้าก่อนหน้า"
          disabled={currentPage <= 1}
          onClick={() => onPageChange(currentPage - 1)}
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>

        {/* หมายเลขหน้า */}
        {pages.map((page) => (
          <Button
            key={page}
            type="button"
            variant={currentPage === page ? 'default' : 'outline'}
            size="icon"
            aria-label={`หน้า ${page}`}
            aria-current={currentPage === page ? 'page' : undefined}
            onClick={() => onPageChange(page)}
          >
            {page}
          </Button>
        ))}

        {/* หน้าถัดไป */}
        <Button
          type="button"
          variant="outline"
          size="icon"
          aria-label="หน้าถัดไป"
          disabled={currentPage >= totalPages}
          onClick={() => onPageChange(currentPage + 1)}
        >
          <ChevronRight className="h-4 w-4" />
        </Button>

      </nav>
    </div>
  )
}

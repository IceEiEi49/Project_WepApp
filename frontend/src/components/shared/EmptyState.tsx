
import type { ReactNode } from 'react'
import { Inbox } from 'lucide-react'

type EmptyStateProps = {
  title?: string
  description?: string
  icon?: ReactNode
  action?: ReactNode
}

export default function EmptyState({
  title = 'ไม่พบข้อมูล',
  description = 'ยังไม่มีรายการข้อมูลในระบบ',
  icon,
  action,
}: EmptyStateProps) {
  return (
    <div className="flex min-h-64 flex-col items-center justify-center gap-4 px-4 py-10 text-center">

      {/* ไอคอน */}
      <div
        aria-hidden="true"
        className="flex h-16 w-16 items-center justify-center rounded-full bg-accent text-primary"
      >
        {icon ?? <Inbox className="h-8 w-8" />}
      </div>

      {/* หัวข้อและคำอธิบาย */}
      <div className="max-w-md">
        <h3 className="text-lg font-semibold text-foreground">
          {title}
        </h3>

        <p className="mt-1 text-sm text-muted-foreground">
          {description}
        </p>
      </div>

      {/* ปุ่มดำเนินการ */}
      {action && (
        <div className="mt-2">
          {action}
        </div>
      )}

    </div>
  )
}

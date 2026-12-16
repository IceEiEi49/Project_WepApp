
export type StatusType =
  | 'available'
  | 'damaged'
  | 'disposed'
  | 'active'
  | 'inactive'

type StatusBadgeProps = {
  status: StatusType
}

const statusConfig: Record<
  StatusType,
  { label: string; className: string }
> = {
  available: {
    label: 'ใช้งานได้',
    className: 'bg-green-100 text-green-800',
  },
  damaged: {
    label: 'ชำรุด',
    className: 'bg-amber-100 text-amber-800',
  },
  disposed: {
    label: 'จำหน่ายแล้ว',
    className: 'bg-gray-100 text-gray-600',
  },
  active: {
    label: 'เปิดใช้งาน',
    className: 'bg-green-100 text-green-800',
  },
  inactive: {
    label: 'ปิดใช้งาน',
    className: 'bg-red-100 text-red-800',
  },
}

export default function StatusBadge({
  status,
}: StatusBadgeProps) {
  const config = statusConfig[status] ?? {
    label: 'ไม่ทราบสถานะ',
    className: 'bg-gray-100 text-gray-600',
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium ${config.className}`}
    >
      {/* จุดแสดงสถานะ */}
      <span
        aria-hidden="true"
        className="h-1.5 w-1.5 rounded-full bg-current"
      />

      {/* ข้อความสถานะ */}
      {config.label}
    </span>
  )
}

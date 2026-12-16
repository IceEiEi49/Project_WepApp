
import { Link, useLocation } from 'react-router-dom'
import { Menu, Bell, UserRound } from 'lucide-react'

type TopbarProps = {
  onMenuClick?: () => void
}

const pageTitles: Record<string, string> = {
  '/dashboard': 'แดชบอร์ด',
  '/equipment': 'จัดการครุภัณฑ์',
  '/rooms': 'จัดการห้อง',
  '/categories': 'จัดการหมวดหมู่',
  '/notifications': 'การแจ้งเตือน',
  '/reports': 'รายงาน',
}

export default function Topbar({ onMenuClick }: TopbarProps) {
  const location = useLocation()

  const pageTitle =
    pageTitles[location.pathname] || 'ระบบจัดการครุภัณฑ์'

  return (
    <header className="flex h-16 shrink-0 items-center justify-between gap-3 border-b border-border bg-card px-4 sm:px-6">

      {/* ส่วนด้านซ้าย */}
      <div className="flex min-w-0 items-center gap-3">

        {/* ปุ่มเปิด Sidebar บนมือถือ */}
        <button
          type="button"
          onClick={onMenuClick}
          disabled={!onMenuClick}
          aria-label="เปิดเมนู"
          className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-primary disabled:opacity-50 lg:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>

        {/* ชื่อหน้าปัจจุบัน */}
        <h2 className="truncate text-base font-semibold text-foreground sm:text-lg">
          {pageTitle}
        </h2>
      </div>

      {/* ส่วนด้านขวา */}
      <div className="flex shrink-0 items-center gap-3">

        {/* การแจ้งเตือน */}
        <Link
          to="/notifications"
          aria-label="การแจ้งเตือน"
          title="การแจ้งเตือน"
          className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-primary"
        >
          <Bell className="h-5 w-5" />
        </Link>

        {/* เส้นแบ่ง */}
        <div className="h-8 w-px bg-border" />

        {/* ข้อมูลผู้ใช้งาน */}
        <div className="flex items-center gap-3">

          {/* รูปโปรไฟล์ */}
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-primary">
            <UserRound className="h-5 w-5" />
          </div>

          {/* ชื่อและข้อมูลบัญชี */}
          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-foreground">
              ผู้ใช้งาน
            </p>

            <p className="text-xs text-muted-foreground">
              บัญชีผู้ใช้
            </p>
          </div>

        </div>
      </div>

    </header>
  )
}

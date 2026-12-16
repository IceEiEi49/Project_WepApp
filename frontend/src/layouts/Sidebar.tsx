
import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  Package,
  DoorOpen,
  Layers,
  Bell,
  FileText,
  LogOut,
} from 'lucide-react'

const menuItems = [
  {
    label: 'แดชบอร์ด',
    path: '/dashboard',
    icon: LayoutDashboard,
  },
  {
    label: 'จัดการครุภัณฑ์',
    path: '/equipment',
    icon: Package,
  },
  {
    label: 'จัดการห้อง',
    path: '/rooms',
    icon: DoorOpen,
  },
  {
    label: 'จัดการหมวดหมู่',
    path: '/categories',
    icon: Layers,
  },
  {
    label: 'การแจ้งเตือน',
    path: '/notifications',
    icon: Bell,
  },
  {
    label: 'รายงาน',
    path: '/reports',
    icon: FileText,
  },
]

export default function Sidebar() {
  return (
    <aside className="flex h-dvh w-64 shrink-0 flex-col border-r border-border bg-sidebar">

      {/* ชื่อระบบ */}
      <div className="flex items-center gap-3 border-b border-border px-4 py-6">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <Package className="h-6 w-6" />
        </div>

        <div>
          <h1 className="text-sm font-bold text-primary">
            ระบบจัดการครุภัณฑ์
          </h1>
          <p className="mt-1 text-xs text-muted-foreground">
            วิศวกรรมคอมพิวเตอร์
          </p>
        </div>
      </div>

      {/* เมนูหลัก */}
      <nav
        aria-label="เมนูหลัก"
        className="flex-1 overflow-y-auto px-3 py-5"
      >
        <p className="mb-3 px-3 text-xs font-medium text-muted-foreground">
          เมนูหลัก
        </p>

        <div className="space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon

            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-primary text-primary-foreground'
                      : 'text-sidebar-foreground hover:bg-accent hover:text-accent-foreground'
                  }`
                }
              >
                <Icon className="h-5 w-5 shrink-0" />
                <span>{item.label}</span>
              </NavLink>
            )
          })}
        </div>
      </nav>

      {/* ออกจากระบบ */}
      <div className="border-t border-border p-3">
        <button
          type="button"
          disabled
          title="รอเชื่อมต่อระบบ Authentication"
          className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium text-destructive disabled:cursor-not-allowed disabled:opacity-60"
        >
          <LogOut className="h-5 w-5" />
          <span>ออกจากระบบ</span>
        </button>
      </div>

    </aside>
  )
}

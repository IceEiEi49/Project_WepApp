import {
  LayoutDashboard,
  Package,
  FileBarChart,
  Settings,
} from "lucide-react"
import type { PageKey } from "./MainLayout"

interface SidebarProps {
  activePage: PageKey
  onNavigate: (page: PageKey) => void
}

const navigationItems = [
  {
    label: "Dashboard",
    icon: LayoutDashboard,
    page: "dashboard" as const,
  },
  {
    label: "ครุภัณฑ์",
    icon: Package,
    page: "equipment" as const,
  },
  {
    label: "รายงาน",
    icon: FileBarChart,
    page: "reports" as const,
  },
]

function Sidebar({ activePage, onNavigate }: SidebarProps) {
  return (
    <aside className="flex min-h-screen w-64 flex-col bg-[#702632] text-white">
      {/* Logo */}
      <div className="border-b border-white/10 px-6 py-6">
        <div className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-lg bg-white/15">
            <Package size={22} />
          </div>

          <div>
            <h1 className="text-base font-semibold">
              Equipment Hub
            </h1>
            <p className="text-sm text-white/60">
              Computer Engineering
            </p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 px-3 py-5">
        <p className="mb-3 px-3 text-sm font-medium text-white/50">
          เมนูหลัก
        </p>

        {navigationItems.map((item) => {
          const Icon = item.icon
          const isActive = item.page === activePage

          return (
            <button
              key={item.label}
              type="button"
              onClick={() => {
                if (item.page) {
                  onNavigate(item.page)
                }
              }}
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-base transition-colors ${
                isActive
                  ? "bg-white/15 font-medium text-white"
                  : "text-white/75 hover:bg-white/10 hover:text-white"
              }`}
            >
              <Icon size={19} />
              <span>{item.label}</span>
            </button>
          )
        })}
      </nav>

      {/* Settings */}
      <div className="border-t border-white/10 p-3">
        <button
          type="button"
          className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm text-white/75 transition-colors hover:bg-white/10 hover:text-white"
        >
          <Settings size={19} />
          <span>ตั้งค่า</span>
        </button>

        <div className="mt-3 border-t border-white/10 px-3 pt-4">
          <p className="text-base font-medium">ผู้ใช้งาน</p>
          <p className="mt-1 text-sm text-white/50">
            Computer Engineering
          </p>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar

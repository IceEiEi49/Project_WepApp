
import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { X } from 'lucide-react'
import Sidebar from '@/layouts/Sidebar'
import Topbar from '@/layouts/Topbar'

export default function MainLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  return (
    <div className="flex h-dvh overflow-hidden bg-background">

      {/* Sidebar สำหรับคอมพิวเตอร์ */}
      <div className="hidden shrink-0 lg:block">
        <Sidebar />
      </div>

      {/* Sidebar สำหรับมือถือและแท็บเล็ต */}
      {isSidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">

          {/* พื้นหลัง Overlay */}
          <button
            type="button"
            aria-label="ปิดเมนู"
            onClick={() => setIsSidebarOpen(false)}
            className="absolute inset-0 bg-black/50"
          />

          {/* เมนูด้านซ้าย */}
          <div className="absolute inset-y-0 left-0">

            {/* ปุ่มปิด Sidebar */}
            <button
              type="button"
              aria-label="ปิด Sidebar"
              onClick={() => setIsSidebarOpen(false)}
              className="absolute left-full top-3 ml-2 rounded-lg bg-card p-2 text-foreground shadow-md"
            >
              <X className="h-5 w-5" />
            </button>

            <div
              onClick={(event) => {
                if (
                  event.target instanceof Element &&
                  event.target.closest('a')
                ) {
                  setIsSidebarOpen(false)
                }
              }}
            >
              <Sidebar />
            </div>

          </div>
        </div>
      )}

      {/* พื้นที่ด้านขวา */}
      <div className="flex min-w-0 flex-1 flex-col">

        {/* Topbar */}
        <Topbar
          onMenuClick={() => setIsSidebarOpen(true)}
        />

        {/* เนื้อหาของแต่ละหน้า */}
        <main className="min-h-0 flex-1 overflow-auto p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>

      </div>

    </div>
  )
}

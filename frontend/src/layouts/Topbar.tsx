import { Menu } from "lucide-react"
import GlobalSearch from "../features/search/GlobalSearch"
import NotificationMenu from "../features/notifications/NotificationMenu"
import type { PageKey } from "./MainLayout"

interface TopbarProps {
  activePage: PageKey
  onMenuClick: () => void
}

function Topbar({ activePage, onMenuClick }: TopbarProps) {
  const pageTitle =
    activePage === "dashboard"
      ? "Dashboard"
      : activePage === "equipment"
        ? "Equipment"
        : "Reports"

  return (
    <header className="flex h-16 items-center justify-between border-b border-border bg-white px-6">
      {/* Left Section */}
      <div className="flex min-w-0 flex-1 items-center gap-4">
        <button
          type="button"
          className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-muted md:hidden"
          aria-label="Open navigation menu"
          onClick={onMenuClick}
        >
          <Menu size={20} />
        </button>

        <div className="min-w-0">
          <h2 className="truncate text-2xl font-semibold">
            {pageTitle}
          </h2>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex shrink-0 items-center gap-2">
        <GlobalSearch />

        <NotificationMenu />
      </div>
    </header>
  )
}

export default Topbar

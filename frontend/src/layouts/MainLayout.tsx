
import { useState, type ReactNode } from "react"
import Sidebar from "./Sidebar"
import Topbar from "./Topbar"
import ChatbotWidget from "../features/chatbot/ChatbotWidget"

export type PageKey = "dashboard" | "equipment" | "reports"

interface MainLayoutProps {
  children: ReactNode
  activePage: PageKey
  onNavigate: (page: PageKey) => void
}

function MainLayout({
  children,
  activePage,
  onNavigate,
}: MainLayoutProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  function handleNavigate(page: PageKey) {
    onNavigate(page)
    setIsMobileMenuOpen(false)
  }

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      {/* Desktop Sidebar */}
      <div className="hidden md:block">
        <Sidebar
          activePage={activePage}
          onNavigate={onNavigate}
        />
      </div>

      {/* Mobile Sidebar Drawer */}
      {isMobileMenuOpen && (
        <>
          <button
            type="button"
            aria-label="Close navigation menu"
            className="fixed inset-0 z-40 bg-black/40 md:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
          />

          <div className="fixed inset-y-0 left-0 z-50 md:hidden">
            <Sidebar
              activePage={activePage}
              onNavigate={handleNavigate}
            />
          </div>
        </>
      )}

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar
          activePage={activePage}
          onMenuClick={() => setIsMobileMenuOpen(true)}
        />

        <main className="flex-1 p-6">
          {children}
        </main>
      </div>

      {/* Chatbot */}
      <ChatbotWidget />
    </div>
  )
}

export default MainLayout

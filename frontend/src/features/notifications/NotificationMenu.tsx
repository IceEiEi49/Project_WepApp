import { useState, useEffect, useRef } from "react"
import { Bell, AlertTriangle, Wrench, Check } from "lucide-react"

interface Notification {
  id: number
  title: string
  description: string
  time: string
  isRead: boolean
  type: "warning" | "maintenance"
}

const initialNotifications: Notification[] = [
  {
    id: 1,
    title: "ครุภัณฑ์ใกล้หมดอายุ",
    description: "คอมพิวเตอร์ตั้งโต๊ะ EQ001",
    time: "5 นาทีที่แล้ว",
    isRead: false,
    type: "warning",
  },
  {
    id: 2,
    title: "ครุภัณฑ์ต้องตรวจสอบ",
    description: "โปรเจกเตอร์ EQ002",
    time: "1 ชั่วโมงที่แล้ว",
    isRead: false,
    type: "maintenance",
  },
  {
    id: 3,
    title: "สถานะครุภัณฑ์เปลี่ยนแปลง",
    description: "เครื่องพิมพ์ EQ003 พร้อมใช้งาน",
    time: "เมื่อวาน",
    isRead: true,
    type: "warning",
  },
]

function NotificationMenu(): import("react").JSX.Element {
  const [isOpen, setIsOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
        if (
         menuRef.current &&
        !menuRef.current.contains(event.target as Node)
        ) {
        setIsOpen(false)
        }
    }

  document.addEventListener("mousedown", handleClickOutside)

  return () => {
    document.removeEventListener("mousedown", handleClickOutside)
  }
}, [])
  const [notifications, setNotifications] = useState(initialNotifications)

  const unreadCount = notifications.filter(
    (notification) => !notification.isRead
  ).length

  const markAsRead = (id: number) => {
    setNotifications((previous) =>
      previous.map((notification) =>
        notification.id === id
          ? { ...notification, isRead: true }
          : notification
      )
    )
  }

  const markAllAsRead = () => {
    setNotifications((previous) =>
      previous.map((notification) => ({
        ...notification,
        isRead: true,
      }))
    )
  }

  return (
  <div ref={menuRef} className="relative">
      <button
        type="button"
        onClick={() => setIsOpen((previous) => !previous)}
        className="relative rounded-lg p-2 text-muted-foreground transition-colors hover:bg-muted"
        aria-label="Notifications"
        aria-expanded={isOpen}
      >
        <Bell size={20} />

        {unreadCount > 0 && (
          <span className="absolute right-1.5 top-1.5 size-2 rounded-full bg-red-500" />
        )}
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full z-50 mt-2 w-80 rounded-xl border border-border bg-white shadow-lg">
          <div className="flex items-center justify-between border-b border-border p-4">
            <div className="flex items-center gap-2">
              <h3 className="font-semibold">Notifications</h3>
              {unreadCount > 0 && (
                <span className="rounded-full bg-red-100 px-2 py-0.5 text-xs font-medium text-red-600">
                  {unreadCount} New
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={markAllAsRead}
              disabled={unreadCount === 0}
              className="text-xs font-medium text-primary hover:underline disabled:cursor-not-allowed disabled:opacity-50"
            >
              Mark all as read
            </button>
          </div>

          <div className="max-h-96 overflow-y-auto">
            {notifications.length === 0 ? (
              <div className="p-6 text-center text-sm text-muted-foreground">
                No notifications
              </div>
            ) : (
              notifications.map((notification) => (
                <button
                  key={notification.id}
                  type="button"
                  onClick={() => markAsRead(notification.id)}
                  className={`flex w-full items-start gap-3 border-b border-border p-4 text-left transition-colors hover:bg-muted/50 ${
                    notification.isRead ? "bg-white" : "bg-accent/40"
                  }`}
                >
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-muted">
                    {notification.type === "warning" ? (
                      <AlertTriangle size={18} className="text-amber-600" />
                    ) : (
                      <Wrench size={18} className="text-amber-600" />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-medium">
                        {notification.title}
                      </p>
                      {!notification.isRead && (
                        <span className="size-2 shrink-0 rounded-full bg-primary" />
                      )}
                    </div>

                    <p className="mt-1 text-xs text-muted-foreground">
                      {notification.description}
                    </p>

                    <p className="mt-2 text-xs text-muted-foreground">
                      {notification.time}
                    </p>
                  </div>

                  {notification.isRead && (
                    <Check size={15} className="shrink-0 text-muted-foreground" />
                  )}
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default NotificationMenu


import { LoaderCircle } from 'lucide-react'

type LoadingProps = {
  message?: string
  fullScreen?: boolean
}

export default function Loading({
  message = 'กำลังโหลดข้อมูล...',
  fullScreen = false,
}: LoadingProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex flex-col items-center justify-center gap-3 ${
        fullScreen ? 'min-h-dvh' : 'min-h-48 py-10'
      }`}
    >
      {/* ไอคอนกำลังโหลด */}
      <LoaderCircle
        aria-hidden="true"
        className="h-9 w-9 animate-spin text-primary"
      />

      {/* ข้อความกำลังโหลด */}
      <p className="text-sm text-muted-foreground">
        {message}
      </p>
    </div>
  )
}

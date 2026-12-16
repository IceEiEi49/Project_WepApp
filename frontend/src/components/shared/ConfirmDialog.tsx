
import { AlertTriangle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
} from '@/components/ui/alert-dialog'

type ConfirmDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  description: string
  onConfirm: () => void | Promise<void>
  confirmText?: string
  cancelText?: string
  variant?: 'default' | 'destructive'
  isLoading?: boolean
}

export default function ConfirmDialog({
  open,
  onOpenChange,
  title,
  description,
  onConfirm,
  confirmText = 'ยืนยัน',
  cancelText = 'ยกเลิก',
  variant = 'default',
  isLoading = false,
}: ConfirmDialogProps) {
  return (
    <AlertDialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!isLoading) {
          onOpenChange(nextOpen)
        }
      }}
    >
      <AlertDialogContent>

        <AlertDialogHeader>
          {/* ไอคอนแจ้งเตือน */}
          <div
            className={`mb-2 flex h-12 w-12 items-center justify-center rounded-full ${
              variant === 'destructive'
                ? 'bg-destructive/10 text-destructive'
                : 'bg-accent text-primary'
            }`}
          >
            <AlertTriangle
              aria-hidden="true"
              className="h-6 w-6"
            />
          </div>

          {/* หัวข้อ */}
          <AlertDialogTitle>
            {title}
          </AlertDialogTitle>

          {/* คำอธิบาย */}
          <AlertDialogDescription>
            {description}
          </AlertDialogDescription>
        </AlertDialogHeader>

        {/* ปุ่มดำเนินการ */}
        <AlertDialogFooter>
          <Button
            type="button"
            variant="outline"
            disabled={isLoading}
            onClick={() => onOpenChange(false)}
          >
            {cancelText}
          </Button>

          <Button
            type="button"
            variant={variant}
            disabled={isLoading}
            onClick={onConfirm}
          >
            {isLoading ? 'กำลังดำเนินการ...' : confirmText}
          </Button>
        </AlertDialogFooter>

      </AlertDialogContent>
    </AlertDialog>
  )
}

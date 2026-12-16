
import { Routes, Route, Navigate } from 'react-router-dom'
import MainLayout from '@/layouts/MainLayout'


function PlaceholderPage({ title }: { title: string }) {
  return (
    <div>
      <h1 className="text-2xl font-bold text-primary">
        {title}
      </h1>

      <p className="mt-2 text-muted-foreground">
        อยู่ระหว่างการพัฒนา
      </p>
    </div>
  )
}

export default function AppRoutes() {
  return (
    <Routes>

      {/* หน้าเริ่มต้น */}
      <Route
        path="/"
        element={<Navigate to="/login" replace />}
      />

      {/* หน้าเข้าสู่ระบบ ไม่ใช้ MainLayout */}
      <Route
        path="/login"
        element={<PlaceholderPage title="เข้าสู่ระบบ" />}
      />

      {/* หน้าภายในระบบ ใช้ MainLayout ร่วมกัน */}
      <Route element={<MainLayout />}>
      
      
        <Route
          path="/dashboard"
          element={<PlaceholderPage title="แดชบอร์ด" />}
        />

        <Route
          path="/equipment"
          element={<PlaceholderPage title="จัดการครุภัณฑ์" />}
        />

        <Route
          path="/rooms"
          element={<PlaceholderPage title="จัดการห้อง" />}
        />

        <Route
          path="/categories"
          element={<PlaceholderPage title="จัดการหมวดหมู่" />}
        />

        <Route
          path="/notifications"
          element={<PlaceholderPage title="การแจ้งเตือน" />}
        />

        <Route
          path="/reports"
          element={<PlaceholderPage title="รายงาน" />}
        />

      </Route>

      {/* Route ชั่วคราว รอประสานงานกับ Frontend B */}
      <Route
        path="/search"
        element={<PlaceholderPage title="ค้นหาครุภัณฑ์" />}
      />

      <Route
        path="/chatbot"
        element={<PlaceholderPage title="AI Chatbot" />}
      />

      {/* หน้าไม่พบเว็บไซต์ */}
      <Route
        path="*"
        element={
          <PlaceholderPage title="404 - ไม่พบหน้าเว็บไซต์" />
        }
      />

    </Routes>
  )
}

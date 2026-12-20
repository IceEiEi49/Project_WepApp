import { useState } from "react"
import DashboardPage from "./features/dashboard/DashboardPage"
import EquipmentPage from "./features/equipment/EquipmentPage"
import MainLayout, { type PageKey } from "./layouts/MainLayout"
import ReportsPage from "./features/reports/ReportsPage"

function App(): import("react").JSX.Element {
  const [activePage, setActivePage] = useState<PageKey>("dashboard")

  return (
    <MainLayout
      activePage={activePage}
      onNavigate={setActivePage}
    >
      {activePage === "dashboard" ? (
        <DashboardPage />
      ) : activePage === "equipment" ? (
        <EquipmentPage />
      ) : (
        <ReportsPage />
      )}
    </MainLayout>
  )
}

export default App

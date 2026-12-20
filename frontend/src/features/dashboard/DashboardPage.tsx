const dashboardStats = [
  {
    label: "ครุภัณฑ์ทั้งหมด",
    value: "—",
    description: "จำนวนครุภัณฑ์ในระบบ",
  },
  {
    label: "พร้อมใช้งาน",
    value: "—",
    description: "ครุภัณฑ์ที่พร้อมใช้งาน",
  },
  {
    label: "ชำรุด",
    value: "—",
    description: "ครุภัณฑ์ที่ต้องตรวจสอบ",
  },
  {
    label: "ใกล้หมดอายุ",
    value: "—",
    description: "ครุภัณฑ์ที่ใกล้ครบอายุการใช้งาน",
  },
]

function DashboardPage(): import("react").JSX.Element {
  return (
    <div className="space-y-6">
        {/* Page Heading */}
        <div>
          <h1 className="text-2xl font-semibold">
            Equipment Overview
          </h1>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {dashboardStats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-border bg-white p-5"
            >
              <p className="text-base text-muted-foreground">
                {stat.label}
              </p>

              <p className="mt-3 text-4xl font-semibold">
                {stat.value}
              </p>

              <p className="mt-2 text-sm text-muted-foreground">
                {stat.description}
              </p>
            </div>
          ))}
        </div>

        {/* Recent Equipment */}
        <section className="rounded-xl border border-border bg-white p-5">
          <h2 className="text-base font-semibold">
            รายการครุภัณฑ์ล่าสุด
          </h2>

          <div className="flex min-h-48 items-center justify-center">
            <p className="text-sm text-muted-foreground">
              ยังไม่มีข้อมูลครุภัณฑ์
            </p>
          </div>
        </section>
    </div>
  )
}

export default DashboardPage

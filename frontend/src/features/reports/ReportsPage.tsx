import { useEffect, useState } from "react"
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  type BarRectangleItem,
} from "recharts"

const BAR_TOOLTIP_WIDTH = 176
const BAR_TOOLTIP_HEIGHT = 56
const BAR_TOOLTIP_GAP = 10

const reportStats = [
  {
    label: "ครุภัณฑ์ทั้งหมด",
    value: 120,
    description: "จำนวนครุภัณฑ์ในระบบ",
  },
  {
    label: "พร้อมใช้งาน",
    value: 95,
    description: "ครุภัณฑ์ที่พร้อมใช้งาน",
  },
  {
    label: "ชำรุด",
    value: 15,
    description: "ครุภัณฑ์ที่ต้องตรวจสอบ",
  },
  {
    label: "ใกล้หมดอายุ",
    value: 10,
    description: "ครุภัณฑ์ที่ใกล้ครบอายุการใช้งาน",
  },
]

const statusData = [
  { name: "พร้อมใช้งาน", value: 95, color: "#16A34A" },
  { name: "ชำรุด", value: 15, color: "#DC2626" },
  { name: "ใกล้หมดอายุ", value: 10, color: "#D97706" },
]

const categoryData = [
  { name: "คอมพิวเตอร์", count: 45 },
  { name: "อุปกรณ์นำเสนอ", count: 25 },
  { name: "อุปกรณ์สำนักงาน", count: 30 },
  { name: "อุปกรณ์ไฟฟ้า", count: 20 },
]

function getBarTooltipPosition(
  bar: BarRectangleItem,
): { x: number; y: number } {
  const plot = bar.parentViewBox
  const barCenterY = bar.y + bar.height / 2
  const placeRight =
    bar.x + bar.width + BAR_TOOLTIP_GAP + BAR_TOOLTIP_WIDTH <=
    plot.x + plot.width

  const x = placeRight
    ? bar.x + bar.width + BAR_TOOLTIP_GAP
    : bar.x - BAR_TOOLTIP_GAP - BAR_TOOLTIP_WIDTH

  const y = barCenterY - BAR_TOOLTIP_HEIGHT / 2

  return {
    x: Math.max(
      plot.x,
      Math.min(x, plot.x + plot.width - BAR_TOOLTIP_WIDTH),
    ),
    y: Math.max(
      plot.y,
      Math.min(y, plot.y + plot.height - BAR_TOOLTIP_HEIGHT),
    ),
  }
}

function ReportsPage(): import("react").JSX.Element {
  const [isMobile, setIsMobile] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(max-width: 639px)").matches,
  )
  const [barTooltipPosition, setBarTooltipPosition] = useState<
    { x: number; y: number } | undefined
  >(undefined)

  useEffect(() => {
    const mobileQuery = window.matchMedia("(max-width: 639px)")
    const updateViewport = (event: MediaQueryListEvent) => {
      setIsMobile(event.matches)
    }

    setIsMobile(mobileQuery.matches)
    mobileQuery.addEventListener("change", updateViewport)

    return () => {
      mobileQuery.removeEventListener("change", updateViewport)
    }
  }, [])

  return (
    <div className="space-y-6">
      {/* Page Heading */}
      <div>
        <h1 className="text-2xl font-semibold">
          Equipment Reports
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          สรุปข้อมูลและสถานะครุภัณฑ์ภายในระบบ
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {reportStats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-border bg-white p-5"
          >
            <p className="text-base text-muted-foreground">
              {stat.label}
            </p>
            <p className="mt-3 text-3xl font-semibold">
              {stat.value}
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              {stat.description}
            </p>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2 xl:items-stretch">
        {/* Status Chart */}
        <section className="flex h-full flex-col rounded-xl border border-border bg-white p-5">
          <h2 className="text-base font-semibold">
            สรุปสถานะครุภัณฑ์
          </h2>

          <div className="mt-4 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={95}
                  label
                >
                  {statusData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  allowEscapeViewBox={{ x: false, y: false }}
                  isAnimationActive={false}
                  offset={12}
                  wrapperStyle={{ zIndex: 50, pointerEvents: "none" }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            {statusData.map((item) => (
              <div key={item.name} className="flex items-center gap-2">
                <span
                  className="size-3 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-sm text-muted-foreground">
                  {item.name}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Category Chart */}
        <section className="flex h-full flex-col rounded-xl border border-border bg-white p-5">
          <h2 className="text-base font-semibold">
            จำนวนครุภัณฑ์แยกตามหมวดหมู่
          </h2>

          <div className="mt-4 h-64 sm:h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={categoryData}
                layout={isMobile ? "vertical" : "horizontal"}
                margin={{
                  top: isMobile ? 8 : 10,
                  right: isMobile ? 12 : 10,
                  left: isMobile ? 4 : 0,
                  bottom: isMobile ? 4 : 10,
                }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={isMobile}
                  horizontal={!isMobile}
                />
                <XAxis
                  dataKey={isMobile ? undefined : "name"}
                  type={isMobile ? "number" : "category"}
                  allowDecimals={isMobile ? false : undefined}
                  tick={{ fontSize: isMobile ? 11 : 12 }}
                />
                <YAxis
                  dataKey={isMobile ? "name" : undefined}
                  type={isMobile ? "category" : "number"}
                  allowDecimals={isMobile ? undefined : false}
                  width={isMobile ? 136 : undefined}
                  tick={{ fontSize: isMobile ? 11 : 12 }}
                  tickMargin={isMobile ? 8 : undefined}
                  interval={isMobile ? 0 : undefined}
                />
                <Tooltip
                  allowEscapeViewBox={{ x: false, y: false }}
                  isAnimationActive={false}
                  offset={0}
                  position={barTooltipPosition}
                  shared={false}
                  trigger={isMobile ? "click" : "hover"}
                  cursor={false}
                  wrapperStyle={{
                    zIndex: 50,
                    pointerEvents: "none",
                    width: BAR_TOOLTIP_WIDTH,
                    height: BAR_TOOLTIP_HEIGHT,
                    overflow: "hidden",
                  }}
                  content={({ active, payload, label }) =>
                    active && payload?.length ? (
                      <div
                        style={{
                          boxSizing: "border-box",
                          width: BAR_TOOLTIP_WIDTH,
                          height: BAR_TOOLTIP_HEIGHT,
                          padding: 8,
                          border: "1px solid #e5e7eb",
                          borderRadius: 8,
                          background: "white",
                        }}
                      >
                        <div className="truncate text-sm text-muted-foreground">
                          {label}
                        </div>
                        <div className="mt-1 font-semibold">
                          {payload[0].name}: {payload[0].value}
                        </div>
                      </div>
                    ) : null
                  }
                />
                <Bar
                  dataKey="count"
                  name="จำนวนครุภัณฑ์"
                  fill="#702632"
                  barSize={isMobile ? 14 : 22}
                  radius={isMobile ? [0, 5, 5, 0] : [5, 5, 0, 0]}
                  isAnimationActive={false}
                  onMouseEnter={(bar) => {
                    if (!isMobile) {
                      setBarTooltipPosition(getBarTooltipPosition(bar))
                    }
                  }}
                  onMouseLeave={() => {
                    if (!isMobile) {
                      setBarTooltipPosition(undefined)
                    }
                  }}
                  onClick={(bar) => {
                    if (isMobile) {
                      setBarTooltipPosition(getBarTooltipPosition(bar))
                    }
                  }}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>
    </div>
  )
}

export default ReportsPage

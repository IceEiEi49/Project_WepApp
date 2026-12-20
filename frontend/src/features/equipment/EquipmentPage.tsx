import { useState } from "react"
import { Plus, Search, Pencil, Trash2, Eye } from "lucide-react"

const equipmentList = [
  {
    id: "EQ001",
    name: "คอมพิวเตอร์ตั้งโต๊ะ",
    category: "คอมพิวเตอร์",
    room: "ห้องปฏิบัติการ 1",
    status: "พร้อมใช้งาน",
  },
  {
    id: "EQ002",
    name: "โปรเจกเตอร์",
    category: "อุปกรณ์นำเสนอ",
    room: "ห้องเรียน 201",
    status: "ชำรุด",
  },
  {
    id: "EQ003",
    name: "เครื่องพิมพ์",
    category: "อุปกรณ์สำนักงาน",
    room: "ห้องสำนักงาน",
    status: "พร้อมใช้งาน",
  },
  {
    id: "EQ004",
    name: "เครื่องสำรองไฟ",
    category: "อุปกรณ์ไฟฟ้า",
    room: "ห้องปฏิบัติการ 2",
    status: "พร้อมใช้งาน",
  },
]

function EquipmentPage(): import("react").JSX.Element {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("ทุกหมวดหมู่")
  const [selectedStatus, setSelectedStatus] = useState("ทุกสถานะ")
  const normalizedSearchQuery = searchQuery.toLowerCase()
  const filteredEquipment = equipmentList.filter((equipment) => {
    const matchesSearch =
      equipment.id.toLowerCase().includes(normalizedSearchQuery) ||
      equipment.name.toLowerCase().includes(normalizedSearchQuery)
    const matchesCategory =
      selectedCategory === "ทุกหมวดหมู่" ||
      equipment.category === selectedCategory
    const matchesStatus =
      selectedStatus === "ทุกสถานะ" || equipment.status === selectedStatus

    return matchesSearch && matchesCategory && matchesStatus
  })

  return (
    <div className="space-y-6">
        {/* Page Heading */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-semibold">
              Equipment Management
            </h1>
          </div>

          <button
            type="button"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#702632] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#8F3544]"
          >
            <Plus size={18} />
            เพิ่มครุภัณฑ์
          </button>
        </div>

        {/* Search and Filters */}
        <section className="rounded-xl border border-border bg-white p-5">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="relative md:col-span-1">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
              />
              <input
                type="text"
                placeholder="ค้นหารหัสหรือชื่อครุภัณฑ์"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-11 w-full rounded-lg border border-border bg-white pl-10 pr-3 text-sm outline-none transition-colors focus:border-[#702632]"
              />
            </div>

            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="h-11 rounded-lg border border-border bg-white px-3 text-sm outline-none focus:border-[#702632]"
            >
              <option>ทุกหมวดหมู่</option>
              <option>คอมพิวเตอร์</option>
              <option>อุปกรณ์นำเสนอ</option>
              <option>อุปกรณ์สำนักงาน</option>
              <option>อุปกรณ์ไฟฟ้า</option>
            </select>

            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="h-11 rounded-lg border border-border bg-white px-3 text-sm outline-none focus:border-[#702632]"
            >
              <option>ทุกสถานะ</option>
              <option>พร้อมใช้งาน</option>
              <option>ชำรุด</option>
              <option>อยู่ระหว่างซ่อม</option>
            </select>
          </div>
        </section>

        {/* Equipment Table */}
        <section className="overflow-hidden rounded-xl border border-border bg-white">
          <div className="flex items-center justify-between border-b border-border px-5 py-4">
            <h2 className="text-base font-semibold">
              รายการครุภัณฑ์
            </h2>
            <p className="text-sm text-muted-foreground">
              ทั้งหมด {filteredEquipment.length} รายการ
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[800px] text-left text-sm">
              <thead className="bg-muted/50 text-muted-foreground">
                <tr>
                  <th className="px-5 py-3 font-medium">รหัสครุภัณฑ์</th>
                  <th className="px-5 py-3 font-medium">ชื่อครุภัณฑ์</th>
                  <th className="px-5 py-3 font-medium">หมวดหมู่</th>
                  <th className="px-5 py-3 font-medium">ห้อง</th>
                  <th className="px-5 py-3 font-medium">สถานะ</th>
                  <th className="px-5 py-3 text-center font-medium">จัดการ</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-border">
                {filteredEquipment.map((equipment) => (
                    <tr key={equipment.id} className="transition-colors hover:bg-muted/30">
                      <td className="px-5 py-4 font-medium">
                        {equipment.id}
                      </td>
                      <td className="px-5 py-4">
                        {equipment.name}
                      </td>
                      <td className="px-5 py-4 text-muted-foreground">
                        {equipment.category}
                      </td>
                    <td className="px-5 py-4 text-muted-foreground">
                      {equipment.room}
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${
                          equipment.status === "พร้อมใช้งาน"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {equipment.status}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-center gap-2">
                        <button type="button" className="rounded-md p-2 text-muted-foreground hover:bg-muted hover:text-foreground" aria-label="ดูรายละเอียด">
                          <Eye size={17} />
                        </button>
                        <button type="button" className="rounded-md p-2 text-muted-foreground hover:bg-muted hover:text-[#702632]" aria-label="แก้ไข">
                          <Pencil size={17} />
                        </button>
                        <button type="button" className="rounded-md p-2 text-muted-foreground hover:bg-red-50 hover:text-red-600" aria-label="ลบ">
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
  )
}

export default EquipmentPage

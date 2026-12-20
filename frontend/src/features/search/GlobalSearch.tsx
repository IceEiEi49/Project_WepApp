import { useEffect, useRef, useState } from "react"
import { Search, X, Package } from "lucide-react"

const mockEquipment = [
  { id: "EQ001", name: "คอมพิวเตอร์ตั้งโต๊ะ", category: "คอมพิวเตอร์", room: "ห้องปฏิบัติการ 1" },
  { id: "EQ002", name: "จอภาพ Dell", category: "อุปกรณ์คอมพิวเตอร์", room: "ห้องปฏิบัติการ 1" },
  { id: "EQ003", name: "เครื่องโปรเจคเตอร์", category: "อุปกรณ์นำเสนอ", room: "ห้องเรียน 2" },
  { id: "EQ004", name: "เครื่องพิมพ์ HP", category: "อุปกรณ์สำนักงาน", room: "ห้องสำนักงาน" },
]

function GlobalSearch(): import("react").JSX.Element {
  const [isOpen, setIsOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const searchRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        searchRef.current &&
        !searchRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)

    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [])

  const filteredEquipment = mockEquipment.filter((equipment) => {
    const keyword = searchTerm.trim().toLowerCase()

    return (
      equipment.id.toLowerCase().includes(keyword) ||
      equipment.name.toLowerCase().includes(keyword)
    )
  })

  return (
    <div
      ref={searchRef}
      className={`relative h-10 shrink-0 transition-[width] duration-300 ease-in-out ${
        isOpen ? "w-[min(20rem,calc(100vw-12rem))] md:w-80" : "w-10"
      }`}
    >
      {isOpen ? (
        <div className="flex h-10 w-full items-center gap-2 rounded-lg border border-border bg-white px-2">
          <Search size={20} className="shrink-0 text-muted-foreground" />

          <input
            type="text"
            autoFocus
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                setIsOpen(false)
              }
            }}
            placeholder="ค้นหารหัสหรือชื่อครุภัณฑ์..."
            aria-label="ค้นหารหัสหรือชื่อครุภัณฑ์"
            className="h-full min-w-0 flex-1 bg-transparent text-sm outline-none"
          />

          <button
            type="button"
            onClick={() => {
              setIsOpen(false)
              setSearchTerm("")
            }}
            className="rounded-lg p-1 text-muted-foreground hover:bg-muted"
            aria-label="Close search"
          >
            <X size={18} />
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="flex size-10 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted"
          aria-label="Open global search"
          aria-expanded={false}
        >
          <Search size={20} />
        </button>
      )}

      {isOpen && (
        <div className="absolute right-0 top-full z-50 mt-2 max-h-96 w-80 max-w-[calc(100vw-2rem)] overflow-y-auto rounded-xl border border-border bg-white p-3 shadow-lg">
          {!searchTerm.trim() ? (
            <p className="py-8 text-center text-sm text-muted-foreground">
              พิมพ์รหัสหรือชื่อครุภัณฑ์เพื่อค้นหา
            </p>
          ) : filteredEquipment.length > 0 ? (
            <div className="space-y-1">
              {filteredEquipment.map((equipment) => (
                <div
                  key={equipment.id}
                  className="flex items-center gap-3 rounded-lg p-3"
                >
                  <div className="rounded-lg bg-muted p-2">
                    <Package size={20} className="text-primary" />
                  </div>

                  <div>
                    <p className="text-sm font-medium">{equipment.name}</p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {equipment.id} · {equipment.category} · {equipment.room}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="py-8 text-center text-sm text-muted-foreground">
              ไม่พบข้อมูลครุภัณฑ์
            </p>
          )}
        </div>
      )}
    </div>
  )
}

export default GlobalSearch

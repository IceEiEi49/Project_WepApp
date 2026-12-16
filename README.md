# ระบบจัดการครุภัณฑ์ประจำสาขาวิศวกรรมคอมพิวเตอร์

เว็บแอปสำหรับจัดเก็บ ค้นหา และบริหารข้อมูลครุภัณฑ์ภายในห้องต่าง ๆ ของสาขา พร้อมแจ้งเตือนรายการที่มีอายุถึงเกณฑ์ตรวจสภาพ/จัดซื้อทดแทน และช่องทางสอบถามผ่าน Chatbot

> **สถานะปัจจุบัน:** ฝั่ง Backend วางโครงฐานข้อมูลเสร็จแล้ว (schema, migration, seed, health check) ยังไม่มี API ธุรกิจและหน้าเว็บ ดูรายการที่ทำแล้ว/ที่ต้องทำได้ในหัวข้อ [สถานะงาน](#สถานะงาน)

---

## สารบัญ

1. [Tech Stack](#tech-stack)
2. [โครงสร้างโปรเจกต์และการแบ่งงาน](#โครงสร้างโปรเจกต์และการแบ่งงาน)
3. [ติดตั้งสำหรับสมาชิกใหม่ (ทำก่อนเริ่มงาน)](#ติดตั้งสำหรับสมาชิกใหม่-ทำก่อนเริ่มงาน)
4. [ฐานข้อมูล](#ฐานข้อมูล)
5. [กติกาสำคัญเรื่อง Prisma และฐานข้อมูล](#กติกาสำคัญเรื่อง-prisma-และฐานข้อมูล)
6. [วิธีการทำงานกับ Git](#วิธีการทำงานกับ-git)
7. [สถานะงาน](#สถานะงาน)
8. [แก้ปัญหาที่พบบ่อย](#แก้ปัญหาที่พบบ่อย)
9. [สิ่งที่ทำไปแล้ว (บันทึกการตั้งค่า)](#สิ่งที่ทำไปแล้ว-บันทึกการตั้งค่า)

---

## Tech Stack

| ส่วน | เทคโนโลยี |
|---|---|
| Framework | Next.js (App Router) + TypeScript |
| UI | Tailwind CSS, shadcn/ui, Recharts |
| Backend | Next.js Route Handlers (`app/api/**`) |
| Database | PostgreSQL (โฮสต์บน Supabase) |
| ORM | Prisma **6.19.x** (ล็อกเวอร์ชัน ดูหัวข้อกติกา) |
| Validation | Zod |
| Auth (วางแผน) | Auth.js (Credentials) + RBAC |
| AI (วางแผน) | Gemini API (เรียกฝั่ง server เท่านั้น) |
| Deploy (วางแผน) | GitHub → Vercel (+ Vercel Cron) |

---

## โครงสร้างโปรเจกต์และการแบ่งงาน

โปรเจกต์นี้เป็น **แอป Next.js แอปเดียว** (ไม่แยก frontend/backend เป็นสองโปรเจกต์) เราแบ่งเขตกันด้วยโฟลเดอร์:

```
equipment-system/
├─ prisma/                 ← BACKEND  schema, migrations, seed
├─ lib/
│  ├─ prisma.ts            ← BACKEND  Prisma client (singleton)
│  ├─ guard.ts             ← BACKEND  เช็กสิทธิ์ (จะเพิ่ม)
│  └─ validators/          ← BACKEND  Zod schemas
├─ app/
│  ├─ api/                 ← BACKEND  Route Handlers
│  ├─ (auth)/login/        ← FRONTEND หน้าเข้าสู่ระบบ
│  └─ (dashboard)/         ← FRONTEND หน้า assets / rooms / reports
├─ components/             ← FRONTEND
├─ types/                  ← ใช้ร่วม  TypeScript types ของ API response
└─ docs/
   └─ api-contract.md      ← ใช้ร่วม  สัญญา API ระหว่างสองฝั่ง
```

| ฝ่าย | แก้ได้ | ห้ามแตะ |
|---|---|---|
| **Backend** | `app/api/**`, `lib/**`, `prisma/**` | `components/**`, หน้าใน `app/(…)` |
| **Frontend** | `app/(auth)/**`, `app/(dashboard)/**`, `components/**` | `app/api/**`, `lib/**`, `prisma/**` |
| **ร่วมกัน** | `types/**`, `docs/api-contract.md` | ต้องคุยกันก่อนแก้ |

**สัญญา API:** ฝั่ง Backend จะเขียนรูปแบบ request/response ลง `docs/api-contract.md` ก่อนทำ endpoint ฝั่ง Frontend ทำหน้าจอด้วยข้อมูลปลอม (mock) ตามสัญญาได้เลยโดยไม่ต้องรอ API เสร็จ

---

## ติดตั้งสำหรับสมาชิกใหม่ (ทำก่อนเริ่มงาน)

ทุกคนในทีม **ต่อฐานข้อมูล Supabase ตัวเดียวกัน** (ไม่ต้องสร้างฐานข้อมูลเอง และไม่ต้องรัน migration ใหม่)

### 1. เตรียมเครื่อง

- **Node.js 20 ขึ้นไป** (LTS) ตรวจด้วย `node -v`
- **Git** ตรวจด้วย `git --version`
- **VS Code** (แนะนำ)

### 2. Clone และเข้าโฟลเดอร์แอป

```bash
git clone https://github.com/<OWNER>/<REPO>.git
cd <REPO>/equipment-system
```

> ทุกคำสั่งต่อจากนี้ให้รัน **ในโฟลเดอร์ `equipment-system`** (โฟลเดอร์ที่มี `package.json`)

### 3. ติดตั้ง dependencies

```bash
npm install
```

### 4. ขอค่า `.env` จากเจ้าของฐานข้อมูล

คัดลอกไฟล์ตัวอย่างแล้วเติมค่า:

```bash
# Windows CMD
copy .env.example .env
# Mac / Linux / Git Bash
cp .env.example .env
```

เปิด `.env` แล้วใส่ค่า 2 ตัวนี้ **ซึ่งต้องขอจากเจ้าของฐานข้อมูล (ฝ่าย Backend) ผ่านช่องทางส่วนตัว (แชตส่วนตัว) ห้ามส่งในกลุ่มสาธารณะและห้ามขึ้น GitHub**

```env
DATABASE_URL="postgresql://...pooler.supabase.com:6543/postgres?pgbouncer=true"
DIRECT_URL="postgresql://...pooler.supabase.com:5432/postgres"
```

- `DATABASE_URL` = ตัวที่ใช้ตอนแอปรัน (ผ่าน pooler)
- `DIRECT_URL` = ตัวที่ Prisma ใช้ตอน migrate (Session pooler พอร์ต 5432 เพื่อเลี่ยงปัญหา IPv6)
- รหัสผ่านที่มีอักขระพิเศษ (`@ # / : ?`) จะทำให้ connection string พัง ต้อง URL-encode หรือเปลี่ยนรหัสผ่านให้เป็นตัวอักษร+ตัวเลข

### 5. สร้าง Prisma Client

```bash
npx prisma generate
```

> **ไม่ต้องรัน `prisma migrate dev`** ฐานข้อมูลถูกสร้างตารางและใส่ข้อมูลตัวอย่างไว้แล้ว ถ้าเกิดต้องการให้ตารางตรงกับ migration ล่าสุดใน repo ให้ใช้ `npx prisma migrate deploy` เท่านั้น

### 6. รันและทดสอบ

```bash
npm run dev
```

เปิด <http://localhost:3000/api/health> ถ้าเห็นประมาณนี้ แปลว่าต่อ DB สำเร็จ:

```json
{ "ok": true, "users": 2 }
```

### 7. (ไม่บังคับ) ดูข้อมูลในฐานข้อมูล

```bash
npx prisma studio
```

เปิดที่ <http://localhost:5555> (ปิดด้วย `Ctrl + C`) หรือดูผ่าน Supabase → Table Editor

### บัญชีทดสอบ (ข้อมูล seed)

| username | password | role |
|---|---|---|
| `admin` | `admin1234` | ADMIN |
| `user1` | `user1234` | USER |

> บัญชีเหล่านี้สำหรับพัฒนาเท่านั้น ต้องเปลี่ยน/ลบก่อนใช้งานจริง

---

## ฐานข้อมูล

PostgreSQL บน Supabase จัดการโครงสร้างด้วย Prisma (`prisma/schema.prisma`)

### ตาราง (5 ตาราง)

| ตาราง (Prisma model) | หน้าที่ | ฟิลด์สำคัญ |
|---|---|---|
| `users` (User) | ผู้ใช้งานและบทบาท | `username` (unique), `passwordHash`, `fullName`, `role` (`ADMIN`/`USER`), `isActive` |
| `rooms` (Room) | ห้องที่จัดเก็บครุภัณฑ์ | `roomCode` (unique), `roomName`, `building`, `floor` |
| `categories` (Category) | ประเภทครุภัณฑ์ | `categoryName` (unique), `reviewAfterYears` (default 7), `expectedLifeYears` |
| `purchases` (Purchase) | รายการจัดซื้อ | `purchaseYear` (ค.ศ.), `purchaseDate` (nullable), `purchaseRef`, `supplierName`, `recordedById` → User |
| `assets` (Asset) | ครุภัณฑ์ (1 แถว = 1 ชิ้น) | `assetCode` (unique), `assetName`, `brand`, `model`, `serialNumber`, `unitPrice`, `status`, `categoryId`, `roomId`, `purchaseId` |

สถานะครุภัณฑ์ (`AssetStatus`): `in_use`, `damaged`, `under_repair`, `retired`

### กติกาของข้อมูล (ต้องเข้าใจก่อนเขียน API/หน้าจอ)

1. **1 แถวใน `assets` = ครุภัณฑ์ 1 ชิ้น** ไม่มีฟิลด์ `quantity` จำนวนรวมได้จากการ `count`
2. **ปีที่จัดซื้อเก็บเป็น ค.ศ. เสมอ** ถ้าผู้ใช้/Chatbot ส่งปี พ.ศ. มา ให้แปลง (ลบ 543) ที่ฝั่ง backend แล้วแสดงผล พ.ศ. ที่หน้าจอเท่านั้น
3. `purchaseDate` เป็น nullable (บางรายการรู้แค่ปี) ถ้าเป็น `null` ให้คำนวณอายุจาก `purchaseYear` และแสดงว่า "โดยประมาณ"
4. **เกณฑ์แจ้งเตือนอายุ** อ้างอิง `categories.reviewAfterYears` (ค่าเริ่มต้น 7 ปี) เป็นแนวทางประกอบการวางแผน ไม่ใช่การยืนยันว่าชำรุด
5. **ห้ามลบข้อมูลที่ถูกอ้างอิง** (`onDelete: Restrict`) เช่น ลบห้องที่ยังมีครุภัณฑ์ไม่ได้ ให้เปลี่ยนสถานะเป็น `retired` แทนการลบครุภัณฑ์
6. ราคาใช้ `Decimal(12,2)` ไม่ใช้ float

### CHECK constraints ที่เติมใน migration (SQL ล้วน, Prisma schema ไม่แสดง)

| constraint | ความหมาย |
|---|---|
| `assets_price_nonneg` | `unit_price >= 0` |
| `cat_review_pos` | `review_after_years > 0` |
| `cat_life_pos` | `expected_life_years` ว่างหรือ > 0 |
| `cat_life_ge_review` | `expected_life_years >= review_after_years` |
| `purchase_date_matches_year` | ถ้ามี `purchase_date` ปีต้องตรงกับ `purchase_year` |

ตรวจใน Supabase → SQL Editor:

```sql
SELECT conname, conrelid::regclass AS table_name FROM pg_constraint WHERE contype = 'c' AND connamespace = 'public'::regnamespace;
```

### ข้อมูลตัวอย่าง (seed)

ครุภัณฑ์ 23 ชิ้น (คอมพิวเตอร์ 10, สวิตช์เครือข่าย 3, เก้าอี้ 10) ใน 2 ห้อง (`LAB1`, `NET`) มีรายการที่ซื้อปี 2016–2017 จำนวน 8 ชิ้น ไว้ทดสอบฟีเจอร์ "อายุถึงเกณฑ์" รัน seed ซ้ำได้ ไม่สร้างข้อมูลซ้ำ (เฉพาะฝ่าย Backend): `npx prisma db seed`

---

## กติกาสำคัญเรื่อง Prisma และฐานข้อมูล

### ล็อก Prisma ไว้ที่เวอร์ชัน 6.19.x

โปรเจกต์ตั้งใจใช้ **Prisma 6** (`prisma` และ `@prisma/client` ต้องเป็นเวอร์ชันเดียวกัน) เพราะเวอร์ชันใหม่ (7+, 8 rc) เปลี่ยนวิธีตั้งค่าเยอะ (ย้าย URL ไปไว้ใน `prisma.config.ts`, ต้องใช้ driver adapter) ทำให้โค้ดและเอกสารของทีมใช้ร่วมกันไม่ได้

**ห้าม:**

- รัน `npx prisma init` (ในเวอร์ชันใหม่จะสร้าง `prisma.config.ts` ซึ่งทำให้ Prisma 6 พังด้วย error `definePrismaConfig is not a function`)
- รัน `npm install prisma@latest` / `npm update` กับ Prisma
- มีไฟล์ `prisma.config.ts` หรือบรรทัด `"postinstall": "prisma skills sync"` ใน `package.json` (เป็นของ Prisma 8)

ตรวจว่าเวอร์ชันถูกต้อง:

```bash
npx prisma -v
# prisma และ @prisma/client ต้องขึ้น 6.19.x ทั้งคู่
```

### กติกาการเปลี่ยนโครงสร้างฐานข้อมูล

ทุกคนใช้ **ฐานข้อมูลเดียวกัน** ดังนั้น:

- **เฉพาะเจ้าของ schema (ฝ่าย Backend DB) เท่านั้น** ที่แก้ `prisma/schema.prisma` และรัน `prisma migrate dev`
- **ห้ามรัน `prisma migrate reset` และ `prisma db push`** กับ DB ร่วมนี้ (reset จะลบข้อมูลทั้งหมดของทุกคน)
- ต้องการเพิ่ม/แก้ฟิลด์ → แจ้งฝ่าย Backend ให้ทำ เมื่อ merge แล้วทุกคน `git pull` แล้วรัน `npx prisma generate`
- ถ้าต้องการลองทดลองอะไรที่เสี่ยง ให้ขอสร้างโปรเจกต์ Supabase แยกสำหรับทดสอบ

### ความลับ

- `.env` ห้ามขึ้น Git เด็ดขาด (`.gitignore` กันไว้แล้ว) ตรวจด้วย `git status` ก่อน commit ทุกครั้ง
- ถ้าหลุดขึ้น GitHub ไปแล้ว ให้ **เปลี่ยนรหัสผ่านฐานข้อมูลที่ Supabase ทันที** (Project Settings → Database → Reset password) การลบไฟล์ออกอย่างเดียวไม่พอ เพราะยังอยู่ในประวัติ commit
- API Key ของ Gemini (ภายหลัง) ใส่ใน `.env` และเรียกจากฝั่ง server เท่านั้น

---

## วิธีการทำงานกับ Git

- **ห้าม push ตรงเข้า `main`** ทุกงานทำใน branch แล้วเปิด Pull Request
- ตั้งชื่อ branch ตามฝั่ง/งาน:
  - `backend/rooms-api`, `backend/auth`
  - `frontend/login-page`, `frontend/dashboard`
- Commit message แบบสั้นและอ่านรู้เรื่อง เช่น `feat(api): add GET /api/rooms`, `fix(db): ...`, `docs: ...`
- 1 Pull Request = 1 งานย่อย ให้อีกฝ่ายช่วยดูก่อน merge
- ก่อนเริ่มงานทุกครั้ง:

```bash
git checkout main
git pull
git checkout -b <ชื่อ-branch>
```

---

## สถานะงาน

### เสร็จแล้ว

- [x] สร้างโปรเจกต์ Next.js + TypeScript + Tailwind
- [x] ตั้งค่า Supabase (PostgreSQL) และต่อกับ Prisma 6
- [x] ออกแบบ schema 5 ตารางตาม ER diagram
- [x] Migration แรก + CHECK constraints
- [x] `lib/prisma.ts` (Prisma client singleton)
- [x] Seed ข้อมูลตัวอย่าง
- [x] `/api/health` ทดสอบการเชื่อมต่อ DB
- [x] `.env.example`

### ถัดไป (Backend)

- [ ] `docs/api-contract.md` (สัญญา API สำหรับฝั่ง Frontend)
- [ ] `lib/guard.ts` + Auth.js (Credentials) + RBAC
- [ ] `GET/POST /api/rooms`
- [ ] `GET/POST /api/categories`
- [ ] `GET/POST /api/assets` (ค้นหา, กรองตามห้อง/ประเภท/ปี/สถานะ, แบ่งหน้า)
- [ ] `GET/PATCH/DELETE /api/assets/[id]`
- [ ] `GET /api/assets/aged` (ครุภัณฑ์ถึงเกณฑ์ตรวจสภาพ)
- [ ] `GET /api/dashboard/summary` (สรุปตามห้อง/ประเภท/สถานะ)
- [ ] Cron job แจ้งเตือนอายุ
- [ ] Chatbot (Gemini function calling ผ่าน API ที่ตรวจสิทธิ์แล้ว)

### ถัดไป (Frontend)

- [ ] หน้า Login
- [ ] Layout + Sidebar
- [ ] หน้ารายการครุภัณฑ์ (ตาราง, ค้นหา, กรอง)
- [ ] ฟอร์มเพิ่ม/แก้ไขครุภัณฑ์, จัดการห้อง/ประเภท
- [ ] Dashboard (Recharts)
- [ ] หน้ารายการอายุถึงเกณฑ์
- [ ] ช่องแชต Chatbot

---

## แก้ปัญหาที่พบบ่อย

| อาการ | สาเหตุ / วิธีแก้ |
|---|---|
| `Environment variable not found: DATABASE_URL` | ยังไม่มีไฟล์ `.env` หรืออยู่ผิดโฟลเดอร์ ต้องอยู่ข้าง `package.json` ของ `equipment-system` ชื่อต้องเป็น `.env` พอดี (Windows ระวังกลายเป็น `.env.txt`) |
| `P1001: Can't reach database server` | เช็ก connection string/รหัสผ่าน, ลองใช้ Session pooler (พอร์ต 5432), เน็ตบางเจ้าไม่รองรับ IPv6 ทำให้ต่อ direct ไม่ได้, โปรเจกต์ Supabase แบบฟรีอาจถูก pause เมื่อไม่มีใครใช้นาน ให้เข้า Dashboard แล้วกด Restore |
| `Failed to load config file ... definePrismaConfig is not a function` | มี `prisma.config.ts` ของ Prisma 8 ค้างอยู่ ลบไฟล์ แล้วเช็ก `npx prisma -v` ต้องเป็น 6.x |
| `@prisma/client did not initialize yet` หรือ import `@prisma/client` แล้วไม่เจอ type | ยังไม่ได้รัน `npx prisma generate` |
| `npx prisma -v` ขึ้นเวอร์ชัน prisma กับ client ไม่ตรงกัน | `npm install prisma@6 @prisma/client@6` |
| รันคำสั่ง npm/prisma แล้วได้ package น้อยผิดปกติ / หาไฟล์ไม่เจอ | อยู่ผิดโฟลเดอร์ ต้องอยู่ใน `equipment-system` |
| `/api/health` ขึ้น 500 | ดู error ใน terminal ที่รัน `npm run dev` ส่วนมากคือ `.env` ผิดหรือยังไม่ได้ `generate` |
| `npm audit` เตือน vulnerabilities | ยังไม่ต้องสนใจ และห้ามรัน `npm audit fix --force` เพราะอาจทำให้เวอร์ชันแพ็กเกจพัง |

---

## สิ่งที่ทำไปแล้ว (บันทึกการตั้งค่า)

สำหรับอ้างอิงว่าโปรเจกต์ถูกสร้างขึ้นมาอย่างไร (สมาชิกใหม่ไม่ต้องทำซ้ำ):

1. สร้างโปรเจกต์ด้วย `npx create-next-app@latest equipment-system --typescript --tailwind --app`
2. ติดตั้งแพ็กเกจเพิ่ม: `prisma@6`, `@prisma/client@6`, `zod`, `bcryptjs`, `@types/bcryptjs`, `tsx`
3. สมัคร Supabase สร้างโปรเจกต์ (Region: Singapore) แล้วนำ connection string ใส่ `.env`
4. เขียน `prisma/schema.prisma` (generator `prisma-client-js`, datasource `postgresql` พร้อม `url` และ `directUrl`)
5. สร้าง migration แบบ `--create-only` แล้วเติม CHECK constraints ท้ายไฟล์ `migration.sql` ก่อนรัน `prisma migrate dev`
6. ตรวจใน Supabase Table Editor ว่ามีตารางครบ 5 ตาราง + `_prisma_migrations`
7. เพิ่ม `lib/prisma.ts` (singleton) และ `app/api/health/route.ts`
8. เพิ่ม `prisma/seed.ts` และตั้ง `"prisma": { "seed": "tsx prisma/seed.ts" }` ใน `package.json`
9. เพิ่ม `.env.example` และตรวจว่า `.gitignore` ไม่เก็บ `.env` (แต่อนุญาต `.env.example` ด้วย `!.env.example`)

### ปัญหาที่เคยเจอระหว่างตั้งค่า (เพื่อไม่ให้ซ้ำ)

- ติดตั้ง Prisma 8.0 rc อัตโนมัติ ทำให้ไม่มี `schema.prisma`/`.env` ให้ และใช้ `prisma.config.ts` แทน จึงถอยกลับมาใช้ Prisma 6 (ลบ `prisma.config.ts` และบรรทัด `postinstall` ของ Prisma 8)
- เคยรัน `npm install` ผิดโฟลเดอร์ (โฟลเดอร์แม่แทนที่จะเป็น `equipment-system`) ทำให้เกิด `package.json` และ `node_modules` ซ้ำ ต้องลบทิ้ง

---

## อ้างอิงเอกสาร

- เอกสารโครงงาน: ระบบจัดการครุภัณฑ์ประจำสาขาวิศวกรรมคอมพิวเตอร์ (บทที่ 1–2)
- ER diagram: `diagram-inventory-er.html`
- [Prisma 6 docs](https://www.prisma.io/docs/orm/v6) · [Next.js Route Handlers](https://nextjs.org/docs/app/building-your-application/routing/route-handlers) · [Supabase docs](https://supabase.com/docs)

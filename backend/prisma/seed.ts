import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function getOrCreatePurchase(ref: string, year: number, recordedById: string) {
    const found = await prisma.purchase.findFirst({ where: { purchaseRef: ref } });
    return found ?? prisma.purchase.create({
        data: { purchaseRef: ref, purchaseYear: year, recordedById },
    });
}

async function main() {
    const admin = await prisma.user.upsert({
        where: { username: "admin" },
        update: {},
        create: {
            username: "admin",
            fullName: "ผู้ดูแลระบบ",
            passwordHash: await bcrypt.hash("admin1234", 10),
            role: "ADMIN",
        },
    });

    await prisma.user.upsert({
        where: { username: "user1" },
        update: {},
        create: {
            username: "user1",
            fullName: "ผู้ใช้ทดสอบ",
            passwordHash: await bcrypt.hash("user1234", 10),
            role: "USER",
        },
    });

    const lab1 = await prisma.room.upsert({
        where: { roomCode: "LAB1" },
        update: {},
        create: { roomCode: "LAB1", roomName: "ห้องปฏิบัติการคอมพิวเตอร์ 1", building: "วิศวกรรม", floor: 9 },
    });
    const net = await prisma.room.upsert({
        where: { roomCode: "NET" },
        update: {},
        create: { roomCode: "NET", roomName: "ห้องปฏิบัติการเครือข่าย", building: "วิศวกรรม", floor: 8 },
    });

    const pc = await prisma.category.upsert({
        where: { categoryName: "คอมพิวเตอร์" },
        update: {},
        create: { categoryName: "คอมพิวเตอร์", reviewAfterYears: 7, expectedLifeYears: 10 },
    });
    const network = await prisma.category.upsert({
        where: { categoryName: "อุปกรณ์เครือข่าย" },
        update: {},
        create: { categoryName: "อุปกรณ์เครือข่าย", reviewAfterYears: 7, expectedLifeYears: 10 },
    });
    const furniture = await prisma.category.upsert({
        where: { categoryName: "เฟอร์นิเจอร์" },
        update: {},
        create: { categoryName: "เฟอร์นิเจอร์", reviewAfterYears: 10, expectedLifeYears: 15 },
    });

    const items = [
        { ref: "SEED-2017", year: 2017, prefix: "PC", name: "คอมพิวเตอร์ตั้งโต๊ะ", price: 25000, cat: pc.id, room: lab1.id, n: 5 },
        { ref: "SEED-2023", year: 2023, prefix: "PC", name: "คอมพิวเตอร์ตั้งโต๊ะ", price: 32000, cat: pc.id, room: lab1.id, n: 5 },
        { ref: "SEED-2016", year: 2016, prefix: "SW", name: "สวิตช์เครือข่าย", price: 18000, cat: network.id, room: net.id, n: 3 },
        { ref: "SEED-2019", year: 2019, prefix: "CH", name: "เก้าอี้ปฏิบัติการ", price: 2500, cat: furniture.id, room: lab1.id, n: 10 },
    ];

    for (const it of items) {
        const purchase = await getOrCreatePurchase(it.ref, it.year, admin.id);
        for (let i = 1; i <= it.n; i++) {
            const code = `${it.prefix}-${it.year}-${String(i).padStart(3, "0")}`;
            await prisma.asset.upsert({
                where: { assetCode: code },
                update: {},
                create: {
                    assetCode: code,
                    assetName: it.name,
                    unitPrice: it.price,
                    categoryId: it.cat,
                    roomId: it.room,
                    purchaseId: purchase.id,
                },
            });
        }
    }
}

main()
    .catch((e) => { console.error(e); process.exit(1); })
    .finally(() => prisma.$disconnect());
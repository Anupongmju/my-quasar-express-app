"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.prisma = void 0;
// src/prisma.ts
require("dotenv/config"); // โหลด .env ให้ process.env ใช้งานได้
const client_1 = require("@prisma/client");
const adapter_pg_1 = require("@prisma/adapter-pg");
// ใช้ DATABASE_URL จาก .env
const adapter = new adapter_pg_1.PrismaPg({
    connectionString: process.env.DATABASE_URL,
});
// ทำ global singleton ป้องกัน new PrismaClient บ่อย ๆ ตอน dev (nodemon reload)
const globalForPrisma = globalThis;
exports.prisma = globalForPrisma.prisma ??
    new client_1.PrismaClient({
        adapter, // 👈 สำคัญสำหรับ Prisma 7 + Postgres
        log: ['query', 'info', 'warn', 'error'],
    });
if (process.env.NODE_ENV !== 'production') {
    globalForPrisma.prisma = exports.prisma;
}

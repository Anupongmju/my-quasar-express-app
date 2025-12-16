# ==============================
# Stage 1: Build
# ==============================
FROM node:20-alpine AS builder

# ตั้ง working directory
WORKDIR /app

# คัดลอกไฟล์ package.json และ package-lock.json
COPY package*.json ./

# ติดตั้ง dependencies แบบ clean install
RUN npm ci


# คัดลอก source code ทั้งหมด
COPY . .

# Generate Prisma Client
RUN DATABASE_URL="postgresql://dummy:5432/dummy" npx prisma generate

# Build TypeScript -> JavaScript
RUN npm run build

# ==============================
# Stage 2: Production
# ==============================
FROM node:20-alpine

# ตั้ง working directory
WORKDIR /app

# คัดลอกจาก stage builder มา
COPY --from=builder /app /app

# สร้างโฟลเดอร์สำหรับ logs
RUN mkdir -p logs

# Healthcheck: เช็คว่า server พร้อมใช้งาน
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
  CMD wget --quiet --tries=1 --spider http://localhost:3000/api/demo || exit 1

# เปิดพอร์ตสำหรับ container
EXPOSE 3000

# รัน server
CMD ["node", "dist/server.js"]

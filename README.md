# nextjs-e88

E88 Portal — Next.js 16, Prisma 7, PostgreSQL, NextAuth, Tailwind CSS 4.

## Docker

```bash
docker compose up --build
```

เปิดแอปที่ `http://localhost:3001` (ค่าเริ่มต้น) — ดูรายละเอียดใน `docker-compose.yml`

## Local

ตั้ง `DATABASE_URL` และ `AUTH_SECRET` ใน `.env` (อ้างอิง `.env.example`) แล้ว:

```bash
npm install
npx prisma db push
npm run dev
```

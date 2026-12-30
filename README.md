# สิบไม้พอดี (Cloudflare Workers)

- `public/index.html` หน้าเกม
- `public/game.js` กติกาและการ์ดทั้งหมด แก้ชื่อ คำสั่ง หรือจำนวนการ์ดที่นี่
- `src/worker.js` เซิร์ฟเวอร์ห้องออนไลน์ (Durable Object 1 ตัวต่อ 1 ห้อง)
- `wrangler.jsonc` ตั้งค่า Cloudflare ชื่อโปรเจกต์คือ `sibmai`

## นำขึ้นเว็บผ่าน GitHub (ไม่ต้องลงโปรแกรม)
1. อัปโหลดไฟล์ทั้งหมดในโฟลเดอร์นี้ขึ้น repository ใหม่ ให้ `wrangler.jsonc` อยู่ชั้นนอกสุด
2. Cloudflare > Workers & Pages > Create application > Import a repository
3. เลือก repository ตั้งชื่อโปรเจกต์เป็น `sibmai` แล้วกด Save and Deploy

## นำขึ้นเว็บด้วยคำสั่ง (ต้องมี Node.js 22 ขึ้นไป)
    npm install
    npx wrangler login
    npx wrangler deploy

ห้องที่ไม่มีการเล่นเกิน 24 ชั่วโมงจะถูกลบเอง

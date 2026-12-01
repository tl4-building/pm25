// Service worker ของแอปตรวจวัดฝุ่น PM2.5
// ไม่เก็บแคชหน้าเว็บ เพื่อให้พนักงานได้หน้าล่าสุดทุกครั้งที่อัปเดตไฟล์บน GitHub
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  e.respondWith(fetch(e.request).catch(() =>
    new Response('<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><body style="font-family:sans-serif;padding:24px;text-align:center"><h2>ไม่มีสัญญาณอินเทอร์เน็ต</h2><p>เชื่อมต่ออินเทอร์เน็ตแล้วเปิดแอปใหม่อีกครั้ง</p></body>',
      { headers: { 'Content-Type': 'text/html; charset=utf-8' } })));
});

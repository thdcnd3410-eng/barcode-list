// 인터넷이 끊겨도 열리게 파일을 휴대폰에 담아 둔다
const C = 'barcode-863c7409b0', F = ["./","manifest.json","icon.png","lib/exceljs.min.js","lib/zxing-reader.js","lib/zxing-wasm-data.js"];
addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(F.map(f => new Request(f, { cache: 'reload' })))).then(() => skipWaiting())));
addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('barcode-') && x !== C).map(x => caches.delete(x)))).then(() => clients.claim())));
addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  // 화면은 새것 먼저, 안 되면 담아 둔 것. 나머지는 담아 둔 것 먼저
  e.respondWith(e.request.mode === 'navigate' ? fetch(e.request).catch(() => caches.match('./')) : caches.match(e.request).then(r => r || fetch(e.request)));
});

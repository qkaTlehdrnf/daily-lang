/* 오프라인에서도 열리고, 온라인이면 항상 최신 버전을 받는 서비스 워커 */
const CACHE = 'daily-lang-v11';
const CORE = ['./', 'index.html', 'style.css', 'app.js', 'manifest.webmanifest', 'languages/index.json', 'languages/zh/hsk1.tsv', 'languages/zh/hsk2.tsv', 'languages/zh/hsk3.tsv', 'languages/zh/hsk4.tsv', 'vendor/hanzi-writer.min.js', 'native.js', 'languages/zh/extra.txt', 'languages/zh/sentences/hsk1.tsv', 'languages/zh/sentences/hsk2.tsv', 'languages/zh/sentences/hsk3.tsv', 'languages/zh/sentences/hsk4.tsv', 'icons/icon-192.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// 네트워크 우선: 새로 올린 내용이 바로 반영되고, 인터넷이 없으면 저장본을 씁니다.
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    fetch(req, { cache: 'no-cache' }).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match('index.html')))
  );
});

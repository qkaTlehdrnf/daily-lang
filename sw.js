/* 오프라인에서도 열리고, 온라인이면 항상 최신 버전을 받는 서비스 워커
   (언어팩 단어 데이터는 app.js 가 IndexedDB에 저장합니다) */
const CACHE = 'daily-lang-v47';
const CORE = ['./', 'index.html', 'style.css', 'app.js', 'manifest.webmanifest', 'langs/index.json', 'packs/index.json', 'vendor/hanzi-writer.min.js', 'native.js', 'icons/icon-192.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// 네트워크 우선: 새로 올린 내용이 바로 반영되고, 인터넷이 없으면 저장본을 씁니다.
self.addEventListener('fetch', e => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return;
  // 언어팩 파일은 앱이 받아서 기기 저장소(IndexedDB)에 따로 둡니다. 여기서 또 저장하지 않아요.
  if (/\/(langs|packs)\//.test(url.pathname) && !/\/(langs|packs)\/index\.json$/.test(url.pathname)) return;
  e.respondWith(
    fetch(req, { cache: 'no-cache' }).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match('index.html')))
  );
});

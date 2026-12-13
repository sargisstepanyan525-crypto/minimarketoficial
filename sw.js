// Mini Market service worker: приложение открывается быстро и показывает последнюю версию без интернета.
// HTML/JS/CSS/JSON берутся из сети (всегда свежие), из кэша - только если сети нет.
const CACHE = 'mm-v3';
const SHELL = ['./', 'index.html', 'style.css', 'script.js', 'i18n.js', 'logo.png', 'favicon.png', 'nare.jpg', 'theme.css'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL).catch(() => {})).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Фото товаров с нашего сервера: сначала из кэша, чтобы они не пропадали, если сервер недоступен
  if (url.hostname === 'sgmarket-api.duckdns.org' && url.pathname.indexOf('/img/') === 0) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
      if (res && (res.ok || res.type === 'opaque')) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {}); }
      return res;
    })));
    return;
  }
  if (url.origin !== location.origin) return; // чужие сайты, наш сервер заказов и ИИ не трогаем
  e.respondWith(
    fetch(req).then(res => {
      if (res && res.ok) {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {});
      }
      return res;
    }).catch(() => caches.match(req).then(r => r || (req.mode === 'navigate' ? caches.match('index.html') : Response.error())))
  );
});

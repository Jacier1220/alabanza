// Hosanna Music (web): que la página abra SIN INTERNET (web 3.15; 4.0 con el motor de la app).
// - La página y sus archivos: se piden a internet y, si no hay, salen de lo guardado.
// - Carátulas de las canciones descargadas: se guardan al descargar (caché «hosanna-img») y salen de ahí.
// - El audio NO pasa por aquí: las descargadas suenan desde la memoria del iPhone (IndexedDB) y las demás del servidor.
const V = 'hosanna-pag-4.0';
const BASE = ['./', 'index.html', 'manifest.json', 'icono.png', 'firma.ttf', 'versiculos.txt', 'emisoras.json', 'motor.js', 'tops.json', 'cantantes.json', 'caratulas.json', 'ninos.json', 'nuevos.json'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(BASE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('hosanna-pag-') && k !== V).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.origin === location.origin) {
    if (/\.mp3$/.test(u.pathname)) return;               // audio propio: tal cual (saltos con Range)
    e.respondWith(fetch(r).then(res => {
      if (res.ok && !u.search) { const cp = res.clone(); caches.open(V).then(c => c.put(r, cp)); }
      return res;
    }).catch(() => caches.match(r, {ignoreSearch: true})
      .then(m => m || (r.mode === 'navigate' ? caches.match('./') : Response.error()))));
    return;
  }
  if (/(^|\.)ytimg\.com$|googleusercontent\.com$|ggpht\.com$/.test(u.hostname)) {
    e.respondWith(caches.open('hosanna-img').then(c => c.match(r.url).then(m => m || fetch(r))));
  }
});

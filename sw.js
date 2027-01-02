// Service Worker: App-Dateien offline verfügbar, Fotos und Wetter werden beim Ansehen zwischengespeichert.
const V = 'cp-v14';
const CORE = ['./', 'index.html', 'data.js', 'app.js', 'manifest.webmanifest', 'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('cp-') && k !== V && k !== 'cp-media').map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url);
  // Preise immer frisch aus dem Netz, offline der letzte Stand
  if (u.origin === location.origin && u.pathname.endsWith('/prices.json')) {
    e.respondWith(fetch(r).then(res => { const cp = res.clone(); caches.open(V).then(c => c.put(r, cp)); return res; }).catch(() => caches.match(r)));
    return;
  }
  // Eigene Dateien und Schriften: sofort aus dem Speicher, im Hintergrund aktualisieren
  if (u.origin === location.origin || u.host.endsWith('fonts.googleapis.com') || u.host.endsWith('fonts.gstatic.com')) {
    e.respondWith(caches.open(V).then(c => c.match(r, { ignoreSearch: u.origin === location.origin }).then(hit => {
      const net = fetch(r).then(res => { if (res.ok || res.type === 'opaque') c.put(r, res.clone()); return res; }).catch(() => hit);
      return hit || net;
    })));
    return;
  }
  // Fotos von Wikimedia: einmal laden, danach aus dem Speicher
  if (u.host.endsWith('wikimedia.org')) {
    e.respondWith(caches.open('cp-media').then(c => c.match(r).then(hit => hit || fetch(r).then(res => { c.put(r, res.clone()); return res; }))));
  }
});

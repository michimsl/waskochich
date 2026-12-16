// Service Worker: macht die App installierbar und offline startbar.
// Bei Änderungen an der App die Versionsnummer erhöhen.
const CACHE = 'kochbuch-v43';
const CORE = ['./', './index.html', './config.js', './manifest.webmanifest', './icons/icon-192.png', './icons/logo-symbol.png', './icons/icon-512.png',
  './vendor/supabase.js', './fonts/fonts.css', './fonts/bricolage-grotesque-latin-opsz-normal.woff2', './fonts/figtree-latin-wght-normal.woff2'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(CORE.map(u => c.add(u).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Datenbank- und Login-Anfragen nie aus dem Cache bedienen
  if (url.hostname.endsWith('supabase.co') && !url.pathname.includes('/storage/v1/object/public/')) return;
  const isPage = req.mode === 'navigate' || url.pathname.endsWith('.html') || url.pathname.endsWith('config.js');
  if (isPage) {
    // Netzwerk zuerst, damit Updates sofort ankommen; offline aus dem Cache
    e.respondWith(fetch(req).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy)); return r; })
      .catch(() => caches.match(req).then(r => r || caches.match('./index.html'))));
    return;
  }
  // Alles andere (Schriften, Bibliothek, Rezeptfotos): Cache zuerst, im Hintergrund aktualisieren
  e.respondWith(caches.match(req).then(hit => {
    const net = fetch(req).then(r => { if (r && (r.ok || r.type === 'opaque')) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy)); } return r; }).catch(() => hit);
    return hit || net;
  }));
});

// Push-Benachrichtigungen (z. B. für Admins: neue Rezepte zum Prüfen, Feedback, neue Mitglieder)
self.addEventListener('push', e => {
  let d = {}; try { d = e.data ? e.data.json() : {}; } catch { d = { body: e.data ? e.data.text() : '' }; }
  e.waitUntil(self.registration.showNotification(d.title || 'Was Koch Ich', {
    body: d.body || '', tag: d.tag || undefined, data: { url: d.url || './' },
    icon: './icons/icon-192.png', badge: './icons/icon-192.png', lang: 'de'
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || './', self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const c of list) if (c.url.startsWith(self.registration.scope)) { c.focus(); return c.navigate ? c.navigate(url) : null; }
    return self.clients.openWindow(url);
  }));
});

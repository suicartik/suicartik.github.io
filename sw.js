/* Samur Koyu: yalnız bildirim için service worker. Önbellek YOK (site her yayında güncel gelir). */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('push', e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (_) { d = { title: 'Samur Koyu', body: e.data ? e.data.text() : '' }; }
  const title = d.title || 'Samur Koyu 🦦';
  e.waitUntil(self.registration.showNotification(title, {
    body: d.body || '',
    icon: 'icon.png',
    badge: 'icon.png',
    tag: d.tag || 'koy',          // aynı türden bildirimler üst üste yığılmaz
    renotify: true,               // ama yenisi gelince yine haber verir
    data: { url: d.url || './' },
  }));
});

self.addEventListener('notificationclick', e => {
  e.notification.close();
  const hedef = new URL((e.notification.data && e.notification.data.url) || './', self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const c of list) if (c.url.startsWith(self.registration.scope) && 'focus' in c) return c.focus();
    return self.clients.openWindow(hedef);
  }));
});

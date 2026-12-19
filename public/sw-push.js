/* SharingWala website push service worker.
 * Shows HomelyStay updates sent through Firebase Cloud Messaging (data-only
 * messages, see backend src/config/firebase.js) and opens the matching page
 * when the notification is clicked. No third-party scripts are loaded here. */

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));

/** Website page for a notification payload (the app uses its own routes). */
function pageFor(data) {
  if (data.bookingId) return '/stays/booking/' + encodeURIComponent(data.bookingId);
  if (data.screen === 'homestay_my_stays') return '/stays/host?tab=stays';
  if (data.stayId && data.screen === 'homestay_stay') return '/stays/' + encodeURIComponent(data.stayId);
  return '/stays/trips';
}

self.addEventListener('push', (event) => {
  let payload = {};
  try {
    payload = event.data ? event.data.json() : {};
  } catch (_) {
    payload = {};
  }
  // FCM wraps our fields in `data`; fall back to a top-level shape just in case.
  const data = payload.data || payload || {};
  const note = payload.notification || {};
  const title = data.title || note.title || 'SharingWala';
  const body = data.body || note.body || 'You have a new HomelyStay update.';

  event.waitUntil(
    self.registration.showNotification(title, {
      body,
      icon: '/icon-192.png',
      badge: '/favicon-32x32.png',
      // One notification per booking: a newer update replaces the older one.
      tag: data.bookingId ? 'homestay_' + data.bookingId : undefined,
      renotify: Boolean(data.bookingId),
      data: { url: pageFor(data) },
    }),
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const url = new URL((event.notification.data && event.notification.data.url) || '/stays', self.location.origin).href;
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((wins) => {
      for (const w of wins) {
        if (w.url.startsWith(self.location.origin) && 'focus' in w) {
          return w.focus().then(() => ('navigate' in w ? w.navigate(url) : undefined));
        }
      }
      return self.clients.openWindow(url);
    }),
  );
});

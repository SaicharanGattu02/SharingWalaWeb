/* SharingWala website push service worker.
 * Shows booking and message updates sent through Firebase Cloud Messaging (data-only
 * messages, see backend src/config/firebase.js) and opens the matching page
 * when the notification is clicked. No third-party scripts are loaded here. */

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));

/** Website page for a notification payload (the app uses its own routes). */
function pageFor(data) {
  const valid = id => typeof id === 'string' && /^[a-zA-Z0-9_-]+$/.test(id);
  if (data.type === 'CHAT_MESSAGE') {
    return valid(data.conversationId) ? '/messages/' + data.conversationId : '/messages';
  }
  if (data.type === 'PARKING_KYC' || data.type === 'PARKING_UPDATE') {
    return data.tab === 'spaces' || data.type === 'PARKING_KYC' ? '/parking/host' : '/parking/bookings';
  }
  if (data.module === 'homestay' || /^homestay_/.test(data.screen || '')) {
    if (valid(data.bookingId)) return '/stays/booking/' + data.bookingId;
    if (data.screen === 'homestay_my_stays') return '/stays/host?tab=stays';
    if (valid(data.stayId) && data.screen === 'homestay_stay') return '/stays/' + data.stayId;
    return '/stays/trips';
  }
  if (valid(data.rideId)) return '/rides/' + data.rideId;
  return /^(RIDE_|BOOKING_)/.test(data.type || '') ? '/rides/my' : '/account';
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
  const body = data.body || note.body || 'You have a new update.';

  event.waitUntil(
    self.registration.showNotification(title, {
      body,
      icon: '/icon-192.png',
      badge: '/favicon-32x32.png',
      // One notification per booking: a newer update replaces the older one.
      tag: data.bookingId ? pageFor(data) + ':' + data.bookingId : undefined,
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
      if (new URL(url).origin !== self.location.origin) return;
      const existing = wins.find(w => w.url === url);
      return existing ? existing.focus() : self.clients.openWindow(url);
    }),
  );
});

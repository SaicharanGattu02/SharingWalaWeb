/** @type {import('next').NextConfig} */

const isDev = process.env.NODE_ENV !== 'production';

/**
 * Content-Security-Policy: the browser may only load code, styles and data
 * from this site, plus images from the few hosts the pages really use
 * (OpenStreetMap tiles for the trip-planner map, our API, Unsplash).
 * 'unsafe-inline' scripts are needed for Next.js bootstrapping and the
 * small inline splash/reveal script in app/layout.tsx.
 */
// The browser talks to the API directly for HomelyStay (sign-in, bookings, uploads).
const apiOrigin = (() => {
  try {
    return new URL(process.env.NEXT_PUBLIC_API_URL || 'https://api.sharingwala.com/api/v1').origin;
  } catch {
    return 'https://api.sharingwala.com';
  }
})();

// Firebase: Analytics (gtag script, event collection), installation IDs and
// Cloud Messaging registration for website booking notifications.
const firebaseOrigins = [
  'https://www.googletagmanager.com',
  'https://*.google-analytics.com',
  'https://*.analytics.google.com',
  'https://firebase.googleapis.com',
  'https://firebaseinstallations.googleapis.com',
  'https://fcmregistrations.googleapis.com',
].join(' ');

const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' https://www.googletagmanager.com${isDev ? " 'unsafe-eval'" : ''}`,
  "worker-src 'self' blob:",
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: blob: https://tile.openstreetmap.org https://api.sharingwala.com https://images.unsplash.com ${apiOrigin} ${firebaseOrigins}`,
  "font-src 'self' data:",
  `connect-src 'self' https://tiles.openfreemap.org ${apiOrigin} ${firebaseOrigins}${isDev ? ' ws: wss:' : ''}`,
  'frame-src https://www.openstreetmap.org',
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  ...(isDev ? [] : ['upgrade-insecure-requests']),
].join('; ');

const securityHeaders = [
  { key: 'Content-Security-Policy', value: csp },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(self), payment=(), usb=()' },
  ...(isDev ? [] : [{ key: 'Strict-Transport-Security', value: 'max-age=31536000' }]),
];

const nextConfig = {
  reactStrictMode: true,
  // Don't advertise the framework, and never ship readable source code to browsers.
  poweredByHeader: false,
  productionBrowserSourceMaps: false,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'api.sharingwala.com',
      },
    ],
  },
  async redirects() {
    return ['ride', 'trip'].map(kind => ({
      source: '/r/' + kind + '/:id([A-Za-z0-9_-]+)',
      destination: '/rides/:id',
      permanent: false,
    }));
  },
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }];
  },
};

export default nextConfig;

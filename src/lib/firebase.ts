import { getApp, getApps, initializeApp, type FirebaseApp } from 'firebase/app';
import type { Analytics } from 'firebase/analytics';

// Firebase web config is public by design (it identifies the project, it is not a secret).
// Env vars let a staging build point at a different project.
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || 'AIzaSyAIVxr69jcfUk0gDsSwoBfvDX-1dv1IATg',
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || 'sharingwala.firebaseapp.com',
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || 'sharingwala',
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || 'sharingwala.firebasestorage.app',
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || '755209549646',
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || '1:755209549646:web:eb368e490284be5b2a101f',
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID || 'G-KV2S73VRM0',
};

export function firebaseApp(): FirebaseApp {
  return getApps().length ? getApp() : initializeApp(firebaseConfig);
}

let analyticsPromise: Promise<Analytics | null> | null = null;

/**
 * Analytics only runs in the browser, in production builds (so local dev
 * doesn't pollute the numbers), and only where the browser supports it.
 * Set NEXT_PUBLIC_ANALYTICS=on to test it locally.
 */
export function analytics(): Promise<Analytics | null> {
  if (typeof window === 'undefined') return Promise.resolve(null);
  const enabled = process.env.NODE_ENV === 'production' || process.env.NEXT_PUBLIC_ANALYTICS === 'on';
  if (!enabled) return Promise.resolve(null);
  analyticsPromise ??= import('firebase/analytics')
    .then(async ({ getAnalytics, isSupported }) => ((await isSupported()) ? getAnalytics(firebaseApp()) : null))
    .catch(() => null);
  return analyticsPromise;
}

/** Fire-and-forget custom event, e.g. track('homestay_booking_requested', { nights: 3 }). */
export function track(name: string, params?: Record<string, unknown>) {
  void analytics().then(async (a) => {
    if (!a) return;
    const { logEvent } = await import('firebase/analytics');
    logEvent(a, name, params);
  });
}

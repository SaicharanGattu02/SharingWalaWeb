'use client';

import { api } from './api';
import { firebaseApp } from '@/lib/firebase';

/**
 * Browser notifications for HomelyStay (booking requests, confirmations …).
 * The browser gets a Firebase Cloud Messaging token, which we register with
 * the backend as a WEB device. The backend only sends HomelyStay updates to
 * web tokens; public/sw-push.js shows them.
 */

// Firebase console → Project settings → Cloud Messaging → Web Push certificates → Key pair.
// This is the public half of the key pair; it is safe to ship to browsers.
const VAPID_KEY =
  process.env.NEXT_PUBLIC_FIREBASE_VAPID_KEY ||
  'BCE4e9IOqB27eU1LhVx24AKlp8xMr8-rN6h-CWO8v5XTB3LOA_w-vNKXEEabSZ4eWzhHWJhATp51JuhFeHjnH2w';
const STORE = 'sw-push';
const SW_URL = '/sw-push.js';

export type PushState = 'unsupported' | 'blocked' | 'off' | 'on';

type Stored = { token: string; userId: string };

function readStored(): Stored | null {
  try {
    const v = JSON.parse(localStorage.getItem(STORE) || 'null');
    return v && typeof v.token === 'string' ? v : null;
  } catch {
    return null;
  }
}
function writeStored(v: Stored | null) {
  try {
    if (v) localStorage.setItem(STORE, JSON.stringify(v));
    else localStorage.removeItem(STORE);
  } catch {}
}

export function pushSupported(): boolean {
  return (
    typeof window !== 'undefined' &&
    Boolean(VAPID_KEY) &&
    window.isSecureContext &&
    'Notification' in window &&
    'serviceWorker' in navigator &&
    'PushManager' in window
  );
}

/** Current state for this browser and the signed-in user. */
export function pushState(userId?: string | null): PushState {
  if (!pushSupported()) return 'unsupported';
  if (Notification.permission === 'denied') return 'blocked';
  const s = readStored();
  return Notification.permission === 'granted' && s && (!userId || s.userId === userId) ? 'on' : 'off';
}

async function messagingToken(): Promise<string> {
  const reg = await navigator.serviceWorker.register(SW_URL, { scope: '/' });
  await navigator.serviceWorker.ready;
  const { getMessaging, getToken } = await import('firebase/messaging');
  return getToken(getMessaging(firebaseApp()), { vapidKey: VAPID_KEY, serviceWorkerRegistration: reg });
}

/**
 * Ask permission (only call from a click) and register this browser.
 * Returns the resulting state.
 */
export async function enablePush(userId: string): Promise<PushState> {
  if (!pushSupported()) return 'unsupported';
  const permission = Notification.permission === 'default' ? await Notification.requestPermission() : Notification.permission;
  if (permission !== 'granted') return permission === 'denied' ? 'blocked' : 'off';
  const token = await messagingToken();
  await api('/notifications/device-token', { method: 'POST', body: { deviceToken: token, deviceType: 'WEB' } });
  writeStored({ token, userId });
  return 'on';
}

/** Stop notifications in this browser for the current user. */
export async function disablePush(): Promise<void> {
  const s = readStored();
  writeStored(null);
  if (!s) return;
  await api('/notifications/device-token', { method: 'DELETE', body: { deviceToken: s.token } }).catch(() => {});
  try {
    const { getMessaging, deleteToken } = await import('firebase/messaging');
    await deleteToken(getMessaging(firebaseApp()));
  } catch {}
}

/**
 * After sign-in: if this browser already allowed notifications, keep the
 * backend in step quietly (tokens can rotate, or a different user signed in).
 */
export async function syncPush(userId: string): Promise<void> {
  if (!pushSupported() || Notification.permission !== 'granted') return;
  const s = readStored();
  if (!s) return; // the user never turned alerts on here
  try {
    const token = await messagingToken();
    if (token === s.token && s.userId === userId) return;
    await api('/notifications/device-token', { method: 'POST', body: { deviceToken: token, deviceType: 'WEB' } });
    writeStored({ token, userId });
  } catch {}
}

/** Sign-out cleanup: this browser stops getting the signed-out user's updates. */
export async function forgetPushOnSignOut(): Promise<void> {
  await disablePush();
}

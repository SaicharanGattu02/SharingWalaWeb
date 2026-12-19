'use client';

/**
 * Browser-side client for the SharingWala API.
 *
 * Web sessions never send a device id, so the backend does not register a
 * device session for them: signing in here does not sign the user out of the
 * mobile app (the app's single-device rule only applies to registered devices).
 */

export const API_URL = (process.env.NEXT_PUBLIC_API_URL || 'https://api.sharingwala.com/api/v1').replace(/\/$/, '');

const STORE_KEY = 'sw-auth';

export type SessionUser = {
  id: string;
  displayName?: string | null;
  phone?: string | null;
  avatarUrl?: string | null;
  email?: string | null;
};

export type Session = {
  accessToken: string;
  refreshToken: string;
  user: SessionUser;
};

export class ApiError extends Error {
  status: number;
  code?: string;
  data?: unknown;
  constructor(message: string, status: number, code?: string, data?: unknown) {
    super(message);
    this.status = status;
    this.code = code;
    this.data = data;
  }
}

type Listener = (s: Session | null) => void;
const listeners = new Set<Listener>();

export function readSession(): Session | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(STORE_KEY);
    if (!raw) return null;
    const s = JSON.parse(raw) as Session;
    return s?.accessToken && s?.refreshToken && s?.user?.id ? s : null;
  } catch {
    return null;
  }
}

export function writeSession(s: Session | null) {
  try {
    if (s) window.localStorage.setItem(STORE_KEY, JSON.stringify(s));
    else window.localStorage.removeItem(STORE_KEY);
  } catch {
    /* private mode: the session simply lasts for this page */
  }
  listeners.forEach((l) => l(s));
}

export function onSessionChange(l: Listener) {
  listeners.add(l);
  // Keep tabs in sync.
  const onStorage = (e: StorageEvent) => e.key === STORE_KEY && l(readSession());
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(l);
    window.removeEventListener('storage', onStorage);
  };
}

let refreshing: Promise<boolean> | null = null;

async function refresh(): Promise<boolean> {
  const s = readSession();
  if (!s) return false;
  refreshing ??= (async () => {
    try {
      const res = await fetch(`${API_URL}/auth/refresh-token`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ refreshToken: s.refreshToken }),
      });
      if (!res.ok) {
        // Only a definite rejection signs the user out; network trouble does not.
        if (res.status === 400 || res.status === 401 || res.status === 403) writeSession(null);
        return false;
      }
      const body = await res.json();
      const d = body?.data ?? {};
      const accessToken = d.accessToken || d.token;
      if (!accessToken) return false;
      writeSession({ ...s, accessToken, refreshToken: d.refreshToken || s.refreshToken });
      return true;
    } catch {
      return false;
    } finally {
      setTimeout(() => (refreshing = null), 0);
    }
  })();
  return refreshing;
}

export type ApiResult<T> = { data: T; message: string; meta?: { pagination?: Pagination } };
export type Pagination = { page: number; limit: number; total: number; hasMore: boolean };

type Options = {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  body?: unknown;
  query?: Record<string, string | number | boolean | undefined | null>;
  /** Send the token when there is one, but do not require it. */
  auth?: boolean;
  signal?: AbortSignal;
};

export async function api<T>(path: string, opts: Options = {}, retried = false): Promise<ApiResult<T>> {
  const url = new URL(`${API_URL}${path}`);
  Object.entries(opts.query ?? {}).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== '') url.searchParams.set(k, String(v));
  });

  const headers: Record<string, string> = { Accept: 'application/json' };
  const isForm = typeof FormData !== 'undefined' && opts.body instanceof FormData;
  if (opts.body !== undefined && !isForm) headers['Content-Type'] = 'application/json';
  const s = opts.auth === false ? null : readSession();
  if (s) headers.Authorization = `Bearer ${s.accessToken}`;

  let res: Response;
  try {
    res = await fetch(url, {
      method: opts.method ?? 'GET',
      headers,
      body: opts.body === undefined ? undefined : isForm ? (opts.body as FormData) : JSON.stringify(opts.body),
      signal: opts.signal,
    });
  } catch (e) {
    if ((e as Error)?.name === 'AbortError') throw e;
    throw new ApiError('Could not reach SharingWala. Check your connection and try again.', 0);
  }

  if (res.status === 401 && s && !retried && (await refresh())) {
    return api<T>(path, opts, true);
  }

  let body: { data?: T; message?: string; meta?: ApiResult<T>['meta']; code?: string; errors?: { message?: string }[] } = {};
  try {
    body = await res.json();
  } catch {
    /* empty or non-JSON body */
  }

  if (!res.ok) {
    if (res.status === 401 && s) writeSession(null);
    const detail = Array.isArray(body.errors) && body.errors[0]?.message;
    throw new ApiError(detail || body.message || 'Something went wrong. Please try again.', res.status, body.code, body.data);
  }
  return { data: body.data as T, message: body.message ?? '', meta: body.meta };
}

export function errorMessage(e: unknown) {
  if (e instanceof ApiError) return e.message;
  return 'Something went wrong. Please try again.';
}

/** Uploads one image to the shared upload endpoint and returns its URL. */
export async function uploadImage(file: File): Promise<string> {
  const form = new FormData();
  form.append('file', file);
  const { data } = await api<{ url: string }>('/upload', { method: 'POST', body: form });
  return data.url;
}

export function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result));
    r.onerror = () => reject(new Error('Could not read the file'));
    r.readAsDataURL(file);
  });
}

/** Downscales a photo in the browser so uploads stay quick on mobile data. */
export async function shrinkImage(file: File, max = 1600, quality = 0.82): Promise<File> {
  if (!file.type.startsWith('image/') || file.type === 'image/gif') return file;
  try {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, max / Math.max(bitmap.width, bitmap.height));
    if (scale === 1 && file.size < 900_000) return file;
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    canvas.getContext('2d')?.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, 'image/jpeg', quality));
    if (!blob) return file;
    return new File([blob], file.name.replace(/\.[^.]+$/, '') + '.jpg', { type: 'image/jpeg' });
  } catch {
    return file;
  }
}

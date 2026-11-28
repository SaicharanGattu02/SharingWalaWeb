/**
 * Central logger. The only place in the site allowed to call console.*.
 *
 * - debug / info: development only (silent in production builds).
 * - warn / error: always reported, but only a short message + safe context;
 *   never request bodies, headers, tokens or personal data.
 */
const isDev = process.env.NODE_ENV !== 'production';

type Context = Record<string, string | number | boolean | null | undefined>;

const SENSITIVE = /token|authorization|cookie|password|secret|email|phone|name|message/i;

/** Drops any key that could carry secrets or personal data. */
function safe(context?: Context): Context | undefined {
  if (!context) return undefined;
  const out: Context = {};
  for (const [key, value] of Object.entries(context)) {
    if (!SENSITIVE.test(key)) out[key] = value;
  }
  return out;
}

export const logger = {
  debug(message: string, context?: Context) {
    if (isDev) console.debug(`[sw] ${message}`, safe(context) ?? '');
  },
  info(message: string, context?: Context) {
    if (isDev) console.info(`[sw] ${message}`, safe(context) ?? '');
  },
  warn(message: string, context?: Context) {
    console.warn(`[sw] ${message}`, safe(context) ?? '');
  },
  /** Genuine failures only. Pass the error; only its message is printed. */
  error(message: string, error?: unknown, context?: Context) {
    const reason = error instanceof Error ? error.message : undefined;
    console.error(`[sw] ${message}`, { ...safe(context), ...(reason ? { reason } : {}) });
  },
};

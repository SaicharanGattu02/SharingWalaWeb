/** Keep diagnostics on the server. Never forward payloads or exception text. */
type Context = Record<string, unknown>;

function report(level: 'warn' | 'error', message: string, context?: Context) {
  if (typeof window !== 'undefined') return;
  const status = context?.status;
  console[level]('[sw] ' + message, typeof status === 'number' ? { status } : '');
}

export const logger = {
  warn(message: string, context?: Context) {
    report('warn', message, context);
  },
  error(message: string, _error?: unknown, context?: Context) {
    report('error', message, context);
  },
};

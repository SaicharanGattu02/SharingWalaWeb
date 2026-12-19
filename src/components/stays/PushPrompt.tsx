'use client';

import { usePushState } from '@/lib/sw/usePushState';
import React, { useEffect, useState } from 'react';
import { BellRing, BellOff, X } from 'lucide-react';
import { useAuth } from '@/lib/sw/auth';
import { enablePush, pushState } from '@/lib/sw/push';
import { useToast } from '@/components/sw/ui';
import { cn } from '@/lib/utils';



/**
 * "Get alerts in this browser" card for signed-in users.
 * Hidden when unsupported, already on, or dismissed (for a week).
 * `role` only changes the wording.
 */
export function PushPrompt({ role = 'guest', className }: { role?: 'guest' | 'host'; className?: string }) {
  const { user } = useAuth();
  const DISMISS_KEY = 'sw-push-dismissed:' + user?.id;
  const toast = useToast();
  const [state, setState] = usePushState(user?.id);
  const [dismissed, setDismissed] = useState(true);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    try {
      const at = Number(localStorage.getItem(DISMISS_KEY) || 0);
      setDismissed(Date.now() - at < 7 * 24 * 60 * 60 * 1000);
    } catch {
      setDismissed(false);
    }
  }, [DISMISS_KEY]);

  if (!user || state === 'unsupported' || state === 'on' || dismissed) return null;

  const turnOn = async () => {
    setBusy(true);
    try {
      const next = await enablePush(user.id);
      setState(next);
      if (next === 'on') toast('Notifications on. We’ll alert you here about bookings and messages.');
      else if (next === 'off') toast('Permission dismissed. Tap Turn on to try again.');
      else if (next === 'blocked') toast('Notifications are blocked for this site in your browser settings.');
    } catch {
      toast('Couldn’t turn on notifications. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  const dismiss = () => {
    try {
      localStorage.setItem(DISMISS_KEY, String(Date.now()));
    } catch {}
    setDismissed(true);
  };

  if (state === 'blocked') {
    return (
      <div className={cn('flex items-start gap-3 rounded-2xl border border-white/[0.08] bg-ink-850 px-4 py-3 text-sm', className)}>
        <BellOff className="mt-0.5 h-4 w-4 flex-shrink-0 text-slate-400" aria-hidden="true" />
        <p className="text-slate-400">
          Browser notifications are blocked for this site. To get booking updates here, allow notifications in your browser&apos;s site settings.
        </p>
        <button type="button" aria-label="Dismiss" onClick={dismiss} className="ml-auto p-2"><X size={18} /></button>
      </div>
    );
  }

  return (
    <div
      className={cn(
        'flex flex-col gap-3 rounded-2xl border border-brand-gold-500/30 bg-brand-gold-500/[0.07] p-4 sm:flex-row sm:items-center',
        className
      )}
    >
      <span className="grid h-10 w-10 flex-shrink-0 place-items-center rounded-xl bg-brand-gold-500/15 text-brand-gold-400">
        <BellRing className="h-5 w-5" aria-hidden="true" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="font-semibold text-white">Get alerts in this browser</p>
        <p className="mt-0.5 text-sm text-slate-400">
          {role === 'host' ? 'Get guest requests, booking updates and messages.' : 'Get ride, stay and parking updates and new message alerts.'}
        </p>
      </div>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={turnOn}
          disabled={busy}
          className="rounded-full bg-brand-gold-500 px-4 py-2 text-sm font-bold text-ink-950 transition hover:bg-brand-gold-400 disabled:opacity-60"
        >
          {busy ? 'Turning on…' : 'Turn on'}
        </button>
        <button
          type="button"
          onClick={dismiss}
          aria-label="Not now"
          className="grid h-9 w-9 place-items-center rounded-full text-slate-400 hover:bg-white/[0.06] hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

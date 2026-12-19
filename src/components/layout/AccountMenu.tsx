'use client';

import { usePushState } from '@/lib/sw/usePushState';
import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { Bell, CalendarCheck, Car, CircleParking, Home, LogIn, LogOut, MessageCircle, User, Warehouse } from 'lucide-react';
import { useAuth } from '@/lib/sw/auth';
import { cn } from '@/lib/utils';
import { useToast } from '@/components/sw/ui';
import { disablePush, enablePush, pushState } from '@/lib/sw/push';

function initials(name?: string | null) {
  const parts = (name || '').trim().split(/\s+/).filter(Boolean);
  return (parts[0]?.[0] ?? '') + (parts[1]?.[0] ?? '') || 'SW';
}

export function Avatar({ name, url, className }: { name?: string | null; url?: string | null; className?: string }) {
  const [broken, setBroken] = useState<string | null>(null);
  return url && url !== broken ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={url} onError={() => setBroken(url)} alt="" className={cn('rounded-full object-cover', className)} />
  ) : (
    <span className={cn('grid place-items-center rounded-full bg-brand-gold-500 font-bold uppercase text-ink-950', className)}>
      {initials(name)}
    </span>
  );
}

/** On/off switch for this browser's notifications. Hidden where unsupported. */
export function PushToggle({ className, explain = false }: { className?: string; explain?: boolean }) {
  const toast = useToast();
  const { user } = useAuth();
  const [state, setState] = usePushState(user?.id);
  const [busy, setBusy] = useState(false);

  if (!user) return null;
  if (state === 'unsupported') return explain ? (
    <p className="px-3 py-2 text-sm text-slate-400">Browser alerts are unavailable here. Try a supported browser over HTTPS.</p>
  ) : null;
  const on = state === 'on';
  const toggle = async () => {
    if (busy) return;
    if (state === 'blocked') return toast('Allow notifications in your browser site settings, then try again.');
    setBusy(true);
    try {
      if (on) {
        await disablePush();
        setState('off');
      } else {
        const result = await enablePush(user.id);
        setState(result);
        toast(result === 'on' ? 'Browser alerts enabled.' : result === 'blocked' ? 'Notifications are blocked in site settings.' : 'Permission was not granted.');
      }
    } catch {
      toast('Could not update alerts. Please retry.');
      setState(pushState(user.id));
    } finally {
      setBusy(false);
    }
  };
  return (
    <button
      type="button"
      role={explain ? 'switch' : 'menuitemcheckbox'}
      aria-checked={on}
      onClick={toggle}
      disabled={busy}
      title={state === 'blocked' ? 'Blocked in your browser settings' : undefined}
      className={cn(
        'flex min-h-[42px] w-full items-center gap-3 rounded-xl px-3 text-left text-sm font-medium text-slate-300 hover:bg-white/[0.06] hover:text-white disabled:opacity-60',
        className
      )}
    >
      <Bell className="h-4 w-4 text-slate-500" aria-hidden="true" />
      <span className="flex-1">{state === 'blocked' ? 'Alerts blocked' : 'Browser alerts'}</span>
      <span
        aria-hidden="true"
        className={cn('relative h-5 w-9 rounded-full transition-colors', on ? 'bg-brand-gold-500' : 'bg-white/15')}
      >
        <span className={cn('absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-all', on ? 'left-[18px]' : 'left-0.5')} />
      </span>
    </button>
  );
}

export const LINKS = [
  { href: '/notifications', label: 'Notifications', Icon: Bell },
  { href: '/rides/my', label: 'My rides', Icon: Car },
  { href: '/stays/trips', label: 'My stays', Icon: CalendarCheck },
  { href: '/parking/bookings', label: 'My parking', Icon: CircleParking },
  { href: '/messages', label: 'Messages', Icon: MessageCircle },
];
export const HOST_LINKS = [
  { href: '/stays/host', label: 'Host a stay', Icon: Home },
  { href: '/parking/host', label: 'Your parking spaces', Icon: Warehouse },
];

export function AccountMenu() {
  const { ready, user, requireLogin, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', onDown);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  if (!ready) return <span className="hidden h-10 w-10 sm:block" aria-hidden="true" />;

  if (!user) {
    return (
      <button
        type="button"
        onClick={() => requireLogin()}
        className="hidden min-h-[40px] items-center gap-1.5 whitespace-nowrap rounded-full px-3 text-sm font-semibold text-slate-300 transition-colors hover:text-white sm:inline-flex"
      >
        <LogIn className="h-4 w-4" aria-hidden="true" /> Sign in
      </button>
    );
  }

  return (
    <div ref={ref} className="relative hidden sm:block">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label="Your account"
        className="grid h-10 w-10 place-items-center rounded-full ring-2 ring-transparent transition hover:ring-brand-gold-500/40"
      >
        <Avatar name={user.displayName} url={user.avatarUrl} className="h-9 w-9 text-xs" />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.16 }}
            className="absolute right-0 top-12 w-60 origin-top-right overflow-hidden rounded-2xl border border-white/10 bg-ink-850 p-1.5 shadow-2xl"
          >
            <div className="flex items-center gap-3 px-3 py-2.5">
              <Avatar name={user.displayName} url={user.avatarUrl} className="h-9 w-9 text-xs" />
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-white">{user.displayName || 'SharingWala user'}</p>
                {user.phone && <p className="truncate text-xs text-slate-500">{user.phone}</p>}
              </div>
            </div>
            <div className="my-1 h-px bg-white/[0.08]" />
            {LINKS.map(({ href, label, Icon }) => (
              <Link
                key={href}
                role="menuitem"
                href={href}
                className="flex min-h-[42px] items-center gap-3 rounded-xl px-3 text-sm font-medium text-slate-300 hover:bg-white/[0.06] hover:text-white"
              >
                <Icon className="h-4 w-4 text-slate-500" aria-hidden="true" /> {label}
              </Link>
            ))}
            <div className="my-1 h-px bg-white/[0.08]" />
            <p className="px-3 pb-1 pt-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500">Hosting</p>
            {HOST_LINKS.map(({ href, label, Icon }) => (
              <Link
                key={href}
                role="menuitem"
                href={href}
                className="flex min-h-[42px] items-center gap-3 rounded-xl px-3 text-sm font-medium text-slate-300 hover:bg-white/[0.06] hover:text-white"
              >
                <Icon className="h-4 w-4 text-slate-500" aria-hidden="true" /> {label}
              </Link>
            ))}
            <div className="my-1 h-px bg-white/[0.08]" />
            <PushToggle />
            <button
              role="menuitem"
              type="button"
              onClick={() => {
                setOpen(false);
                logout();
              }}
              className="flex min-h-[42px] w-full items-center gap-3 rounded-xl px-3 text-sm font-medium text-slate-300 hover:bg-white/[0.06] hover:text-white"
            >
              <LogOut className="h-4 w-4 text-slate-500" aria-hidden="true" /> Sign out
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/** Account row for the mobile menu. */
export function MobileAccount() {
  const { ready, user, requireLogin, logout } = useAuth();
  if (!ready) return null;
  if (!user) {
    return (
      <button
        type="button"
        onClick={() => requireLogin()}
        className="flex min-h-[52px] w-full items-center gap-3 rounded-2xl border border-white/[0.08] bg-ink-850 px-4 text-left text-sm font-semibold text-slate-100"
      >
        <User className="h-5 w-5 text-brand-gold-400" aria-hidden="true" /> Sign in with your mobile number
      </button>
    );
  }
  return (
    <div className="rounded-2xl border border-white/[0.08] bg-ink-850 p-3">
      <div className="flex items-center gap-3">
        <Avatar name={user.displayName} url={user.avatarUrl} className="h-10 w-10 text-sm" />
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-white">{user.displayName || 'SharingWala user'}</p>
          {user.phone && <p className="truncate text-xs text-slate-500">{user.phone}</p>}
        </div>
        <button type="button" onClick={() => logout()} className="rounded-full px-3 py-2 text-xs font-semibold text-slate-400 hover:text-white">
          Sign out
        </button>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2">
        {[...LINKS, ...HOST_LINKS].map(({ href, label, Icon }) => (
          <Link key={href} href={href} className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-white/[0.05] text-sm font-semibold text-slate-200">
            <Icon className="h-4 w-4" aria-hidden="true" /> {label}
          </Link>
        ))}
      </div>
      <PushToggle className="mt-2" />
    </div>
  );
}

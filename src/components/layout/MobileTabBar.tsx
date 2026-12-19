'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Car, CircleParking, Home, House, Map, UserRound } from 'lucide-react';
import { cn } from '@/lib/utils';

const TABS = [
  { href: '/', label: 'Home', Icon: House, match: (p: string) => p === '/' },
  { href: '/rides', label: 'Rides', Icon: Car, match: (p: string) => p.startsWith('/rides') },
  { href: '/stays', label: 'Stays', Icon: Home, match: (p: string) => p.startsWith('/stays') },
  { href: '/parking', label: 'Parking', Icon: CircleParking, match: (p: string) => p.startsWith('/parking') },
  { href: '/trip-planner', label: 'Plan', Icon: Map, match: (p: string) => p === '/trip-planner' },
  { href: '/account', label: 'Account', Icon: UserRound, match: (p: string) => p.startsWith('/account') || p.startsWith('/notifications') || p.startsWith('/messages') },
];

/** Pages with their own sticky bottom bar (booking bars, form footers, chat box) hide the tabs. */
function hidden(p: string) {
  if (/\/(new|edit)(\/|$)/.test(p)) return true; // listing forms
  if (/^\/messages\/.+/.test(p)) return true; // chat box
  const detail = p.match(/^\/(stays|parking|rides)\/([^/]+)$/);
  return Boolean(detail && !['trips', 'host', 'bookings', 'my'].includes(detail[2]));
}

/** App-style bottom navigation for phones. */
export function MobileTabBar() {
  const pathname = usePathname() || '/';
  if (hidden(pathname)) return null;
  return (
    <>
      {/* Spacer so the footer isn't covered */}
      <div className="h-16 md:hidden" aria-hidden="true" />
      <nav
        aria-label="Quick navigation"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-white/[0.08] bg-ink-950/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl md:hidden"
      >
        <ul className="grid grid-cols-6">
          {TABS.map(({ href, label, Icon, match }) => {
            const active = match(pathname);
            return (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={active ? 'page' : undefined}
                  className={cn('flex h-16 flex-col items-center justify-center gap-1 text-[11px] font-semibold transition-colors', active ? 'text-brand-gold-400' : 'text-slate-400')}
                >
                  <Icon className={cn('h-5 w-5', active && 'scale-110 rounded-md ring-4 ring-brand-gold-500/15')} aria-hidden="true" />
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}

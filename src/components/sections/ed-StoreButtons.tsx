import React from 'react';
import { SITE_CONFIG } from '@/lib/constants';
import { cn } from '@/lib/utils';

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true" fill="currentColor">
      <path d="M3.6 2.2a1.4 1.4 0 0 0-.6 1.2v17.2c0 .5.2.9.6 1.2l9.7-9.8L3.6 2.2Zm10.8 10.9 2.6 2.6-11.2 6.4 8.6-9Zm3.8-3.3 2.6 1.5c.9.5.9 1.8 0 2.3l-2.6 1.5-2.9-2.6 2.9-2.7ZM5.8 1.9 17 8.3l-2.6 2.6-8.6-9Z" />
    </svg>
  );
}

function AppleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true" fill="currentColor">
      <path d="M16.4 12.6c0-2.6 2.1-3.8 2.2-3.9-1.2-1.8-3.1-2-3.7-2-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.4-.9-1.7 0-3.3 1-4.2 2.6-1.8 3.1-.5 7.7 1.3 10.2.9 1.2 1.9 2.6 3.2 2.6 1.3-.1 1.8-.8 3.3-.8 1.6 0 2 .8 3.4.8 1.4 0 2.3-1.3 3.1-2.5 1-1.4 1.4-2.8 1.4-2.9-.1 0-2.7-1-2.7-4.1ZM13.9 5c.7-.9 1.2-2 1-3.2-1 0-2.3.7-3 1.6-.7.8-1.3 2-1.1 3.1 1.2.1 2.3-.6 3.1-1.5Z" />
    </svg>
  );
}

/** Official store buttons (open in a new tab). */
export function StoreButtons({ className }: { className?: string }) {
  const stores = [
    { href: SITE_CONFIG.downloadUrls.android, label: 'Get it on', name: 'Google Play', icon: <PlayIcon />, primary: true },
    { href: SITE_CONFIG.downloadUrls.ios, label: 'Download on the', name: 'App Store', icon: <AppleIcon />, primary: false },
  ];
  return (
    <div className={cn('flex flex-col gap-3 sm:flex-row', className)}>
      {stores.map((s) => (
        <a
          key={s.name}
          href={s.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${s.label} ${s.name} (opens in a new tab)`}
          className={cn(
            'group inline-flex min-h-[56px] items-center gap-3 rounded-2xl px-5 transition-[transform,background-color,box-shadow,border-color] duration-300 ease-brand hover:-translate-y-0.5 active:scale-[0.98]',
            s.primary
              ? 'bg-brand-gold-500 text-slate-950 shadow-[0_12px_32px_-12px_rgba(255,193,7,0.7)] hover:bg-brand-gold-400'
              : 'border border-white/15 bg-white/[0.04] text-white hover:border-white/30 hover:bg-white/[0.08]'
          )}
        >
          {s.icon}
          <span className="text-left leading-tight">
            <span className={cn('block text-[10px] font-semibold uppercase tracking-wider', s.primary ? 'text-slate-800' : 'text-slate-400')}>
              {s.label}
            </span>
            <span className="block font-display text-base font-extrabold">{s.name}</span>
          </span>
        </a>
      ))}
    </div>
  );
}

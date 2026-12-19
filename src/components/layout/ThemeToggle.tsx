'use client';

import React from 'react';
import { Monitor, Moon, Sun } from 'lucide-react';
import { useTheme, type ThemeChoice } from '@/lib/sw/theme';
import { cn } from '@/lib/utils';

/** Show the active palette. System preference is available in settings. */
export function ThemeToggle({ className }: { className?: string }) {
  const { resolved, setChoice } = useTheme();
  const light = resolved === 'light';
  const label = light ? 'Switch to dark mode' : 'Switch to light mode';
  const Icon = light ? Sun : Moon;
  return (
    <button
      type="button"
      onClick={() => setChoice(light ? 'dark' : 'light')}
      aria-label={label}
      title={label}
      className={cn(
        'palette-button relative grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-slate-300 transition-colors hover:bg-white/[0.08] hover:text-white',
        className
      )}
    >
      <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
    </button>
  );
}

/** Three-way segmented control for the mobile menu. */
export function ThemeSwitch() {
  const { choice, setChoice } = useTheme();
  const items: { v: ThemeChoice; label: string; Icon: typeof Sun }[] = [
    { v: 'light', label: 'Light', Icon: Sun },
    { v: 'dark', label: 'Dark', Icon: Moon },
    { v: 'system', label: 'Auto', Icon: Monitor },
  ];
  return (
    <div role="radiogroup" aria-label="Theme" className="grid grid-cols-3 gap-1 rounded-2xl border border-white/[0.08] bg-ink-900 p-1">
      {items.map(({ v, label, Icon }) => (
        <button
          key={v}
          type="button"
          role="radio"
          aria-checked={choice === v}
          onClick={() => setChoice(v)}
          className={cn(
            'flex min-h-[44px] items-center justify-center gap-2 rounded-xl text-sm font-semibold transition-colors',
            choice === v ? 'bg-ink-700 text-white' : 'text-slate-400 hover:text-white'
          )}
        >
          <Icon className="h-4 w-4" aria-hidden="true" /> {label}
        </button>
      ))}
    </div>
  );
}

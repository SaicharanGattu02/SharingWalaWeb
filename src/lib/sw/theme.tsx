'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

export type ThemeChoice = 'light' | 'dark' | 'system';
type Ctx = { choice: ThemeChoice; resolved: 'light' | 'dark'; setChoice: (c: ThemeChoice) => void };

const ThemeContext = createContext<Ctx>({ choice: 'system', resolved: 'dark', setChoice: () => {} });
const KEY = 'sw-theme';

function systemTheme(): 'light' | 'dark' {
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

function apply(theme: 'light' | 'dark', animate: boolean) {
  const d = document.documentElement;
  if (d.classList.contains(theme)) return;
  if (animate) d.classList.add('theme-anim');
  d.classList.remove('light', 'dark');
  d.classList.add(theme);
  d.dataset.theme = theme;
  if (animate) window.setTimeout(() => d.classList.remove('theme-anim'), 350);
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [choice, setChoiceState] = useState<ThemeChoice>('system');
  const [resolved, setResolved] = useState<'light' | 'dark'>('dark');

  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = window.localStorage.getItem(KEY);
    } catch {}
    const c: ThemeChoice = saved === 'light' || saved === 'dark' ? saved : 'system';
    setChoiceState(c);
    setResolved(document.documentElement.classList.contains('light') ? 'light' : 'dark');
  }, []);

  // Follow the OS while the choice is "system".
  useEffect(() => {
    if (choice !== 'system') return;
    const mq = window.matchMedia('(prefers-color-scheme: light)');
    const on = () => {
      const t = systemTheme();
      apply(t, true);
      setResolved(t);
    };
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, [choice]);

  const setChoice = useCallback((c: ThemeChoice) => {
    setChoiceState(c);
    try {
      if (c === 'system') window.localStorage.removeItem(KEY);
      else window.localStorage.setItem(KEY, c);
    } catch {}
    const t = c === 'system' ? systemTheme() : c;
    apply(t, true);
    setResolved(t);
  }, []);

  return <ThemeContext.Provider value={{ choice, resolved, setChoice }}>{children}</ThemeContext.Provider>;
}

export const useTheme = () => useContext(ThemeContext);

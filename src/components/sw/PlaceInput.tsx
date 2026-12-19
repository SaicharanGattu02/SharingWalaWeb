'use client';

import React, { useEffect, useId, useRef, useState } from 'react';
import { MapPin } from 'lucide-react';
import { placesApi, type Place, type PlacePoint } from '@/lib/sw/rides';
import { cn } from '@/lib/utils';

/**
 * Text box with place suggestions (Google Places via our backend).
 * Typing free text still works: `onChange` gets the text with no coordinates;
 * picking a suggestion resolves coordinates and calls `onPick`.
 */
export function PlaceInput({
  label,
  value,
  placeholder,
  icon,
  onChange,
  onPick,
  className,
}: {
  label: string;
  value: string;
  placeholder: string;
  icon?: React.ReactNode;
  onChange: (text: string) => void;
  onPick: (p: PlacePoint) => void;
  className?: string;
}) {
  const id = useId();
  const [items, setItems] = useState<Place[]>([]);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const typed = useRef(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!typed.current) return;
    const q = value.trim();
    if (q.length < 2) {
      setItems([]);
      return;
    }
    const t = setTimeout(() => {
      placesApi
        .autocomplete(q)
        .then((r) => {
          setItems(r.slice(0, 6));
          setActive(-1);
          setOpen(true);
        })
        .catch(() => setItems([]));
    }, 250);
    return () => clearTimeout(t);
  }, [value]);

  useEffect(() => {
    const onDown = (e: MouseEvent) => !box.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, []);

  const pick = async (p: Place) => {
    typed.current = false;
    setOpen(false);
    onChange(p.name);
    try {
      const point = await placesApi.details(p.placeId);
      onPick({ ...point, name: p.name });
    } catch {
      /* keep the text; search still works by name */
    }
  };

  return (
    <div ref={box} className={cn('relative', className)}>
      <label htmlFor={id} className="flex min-h-[56px] items-center gap-3 rounded-2xl px-4 transition-colors focus-within:bg-white/[0.04]">
        {icon ?? <MapPin className="h-5 w-5 flex-shrink-0 text-brand-gold-400" aria-hidden="true" />}
        <span className="min-w-0 flex-1">
          <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-500">{label}</span>
          <input
            id={id}
            value={value}
            autoComplete="off"
            role="combobox"
            aria-expanded={open && items.length > 0}
            aria-controls={`${id}-list`}
            aria-autocomplete="list"
            onChange={(e) => {
              typed.current = true;
              onChange(e.target.value);
            }}
            onFocus={() => items.length && setOpen(true)}
            onKeyDown={(e) => {
              if (!open || !items.length) return;
              if (e.key === 'ArrowDown') {
                e.preventDefault();
                setActive((a) => (a + 1) % items.length);
              } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                setActive((a) => (a <= 0 ? items.length - 1 : a - 1));
              } else if (e.key === 'Enter' && active >= 0) {
                e.preventDefault();
                void pick(items[active]);
              } else if (e.key === 'Escape') setOpen(false);
            }}
            placeholder={placeholder}
            className="w-full bg-transparent text-[15px] font-medium text-white placeholder:text-slate-500 focus:outline-none"
          />
        </span>
      </label>
      {open && items.length > 0 && (
        <ul
          id={`${id}-list`}
          role="listbox"
          className="absolute left-0 right-0 top-full z-30 mt-2 overflow-hidden rounded-2xl border border-white/10 bg-ink-850 p-1.5 shadow-2xl"
        >
          {items.map((p, i) => (
            <li key={p.placeId} role="option" aria-selected={i === active}>
              <button
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => void pick(p)}
                className={cn(
                  'flex w-full items-start gap-3 rounded-xl px-3 py-2.5 text-left hover:bg-white/[0.06]',
                  i === active && 'bg-white/[0.06]'
                )}
              >
                <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-slate-500" aria-hidden="true" />
                <span className="min-w-0">
                  <span className="block truncate text-sm font-semibold text-white">{p.name}</span>
                  {p.address && <span className="block truncate text-xs text-slate-500">{p.address}</span>}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

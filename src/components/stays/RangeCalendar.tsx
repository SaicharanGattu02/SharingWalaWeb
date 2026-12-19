'use client';

import React, { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { addDays, nightsBetween, parseYmd, todayIst, ymd } from '@/lib/sw/homestay';

const WEEK = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];

type Props = {
  checkIn: string | null;
  checkOut: string | null;
  onChange: (checkIn: string | null, checkOut: string | null) => void;
  /** Nights that cannot be booked (YYYY-MM-DD). A guest may still check out on one. */
  unavailable?: string[];
  maxNights?: number;
  maxAdvanceDays?: number;
  months?: 1 | 2;
  /** Multi-select mode for hosts blocking dates. */
  mode?: 'range' | 'multi';
  selected?: string[];
  onToggle?: (day: string) => void;
};

function monthGrid(year: number, month: number) {
  const first = new Date(year, month, 1);
  const lead = (first.getDay() + 6) % 7; // Monday first
  const days = new Date(year, month + 1, 0).getDate();
  const cells: (string | null)[] = Array.from({ length: lead }, () => null);
  for (let d = 1; d <= days; d++) cells.push(ymd(new Date(year, month, d)));
  return cells;
}

export function RangeCalendar({
  checkIn,
  checkOut,
  onChange,
  unavailable = [],
  maxNights = 30,
  maxAdvanceDays = 365,
  months = 2,
  mode = 'range',
  selected = [],
  onToggle,
}: Props) {
  const today = todayIst();
  const last = addDays(today, maxAdvanceDays);
  const blocked = useMemo(() => new Set(unavailable), [unavailable]);
  const picked = useMemo(() => new Set(selected), [selected]);
  const start = parseYmd(checkIn ?? today);
  const [view, setView] = useState({ y: start.getFullYear(), m: start.getMonth() });
  const [hover, setHover] = useState<string | null>(null);

  // With a check-in picked, the stay can only run until the next unavailable night.
  const limit = useMemo(() => {
    if (mode !== 'range' || !checkIn || checkOut) return null;
    let end = addDays(checkIn, maxNights);
    for (let d = checkIn; d < end; d = addDays(d, 1)) {
      if (blocked.has(d)) {
        end = d;
        break;
      }
    }
    return end;
  }, [mode, checkIn, checkOut, blocked, maxNights]);

  const canGoBack = view.y > parseYmd(today).getFullYear() || view.m > parseYmd(today).getMonth();
  const lastDate = parseYmd(last);
  const canGoFwd = view.y < lastDate.getFullYear() || (view.y === lastDate.getFullYear() && view.m + months - 1 < lastDate.getMonth());

  function disabled(day: string) {
    if (day < today || day > last) return true;
    if (mode === 'multi') return false;
    if (checkIn && !checkOut && limit) {
      // Choosing check-out: any day after check-in up to the limit (inclusive: checkout morning is free).
      if (day > checkIn) return day > limit;
    }
    return blocked.has(day);
  }

  function pick(day: string) {
    if (mode === 'multi') return onToggle?.(day);
    if (!checkIn || checkOut || day <= checkIn) return onChange(day, null);
    if (limit && day > limit) return onChange(day, null);
    onChange(checkIn, day);
  }

  const rangeEnd = checkOut ?? (checkIn && hover && hover > checkIn && (!limit || hover <= limit) ? hover : null);

  return (
    <div className="select-none">
      <div className="mb-3 flex items-center justify-between">
        <button
          type="button"
          onClick={() => setView((v) => (v.m === 0 ? { y: v.y - 1, m: 11 } : { y: v.y, m: v.m - 1 }))}
          disabled={!canGoBack}
          aria-label="Previous month"
          className="grid h-9 w-9 place-items-center rounded-full text-slate-300 hover:bg-white/[0.06] disabled:opacity-30"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={() => setView((v) => (v.m === 11 ? { y: v.y + 1, m: 0 } : { y: v.y, m: v.m + 1 }))}
          disabled={!canGoFwd}
          aria-label="Next month"
          className="grid h-9 w-9 place-items-center rounded-full text-slate-300 hover:bg-white/[0.06] disabled:opacity-30"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
      <div className={cn('grid gap-6', months === 2 && 'sm:grid-cols-2')}>
        {Array.from({ length: months }, (_, k) => {
          const y = view.y + Math.floor((view.m + k) / 12);
          const m = (view.m + k) % 12;
          return (
            <div key={`${y}-${m}`} className={cn(k === 1 && 'hidden sm:block')}>
              <p className="mb-2 text-center font-display text-sm font-bold text-white">
                {new Date(y, m, 1).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}
              </p>
              <div className="grid grid-cols-7 text-center text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                {WEEK.map((w) => (
                  <span key={w} className="py-1.5">
                    {w}
                  </span>
                ))}
              </div>
              <div className="grid grid-cols-7" onMouseLeave={() => setHover(null)}>
                {monthGrid(y, m).map((day, idx) => {
                  if (!day) return <span key={`e${idx}`} />;
                  const off = disabled(day);
                  const isStart = mode === 'range' && day === checkIn;
                  const isEnd = mode === 'range' && day === rangeEnd;
                  const inRange = mode === 'range' && checkIn && rangeEnd && day > checkIn && day < rangeEnd;
                  const isPicked = mode === 'multi' && picked.has(day);
                  const isBlocked = blocked.has(day) && mode === 'range';
                  return (
                    <div
                      key={day}
                      className={cn(
                        'relative py-0.5',
                        inRange && 'bg-brand-gold-500/15',
                        isStart && rangeEnd && 'rounded-l-full bg-brand-gold-500/15',
                        isEnd && checkIn && 'rounded-r-full bg-brand-gold-500/15'
                      )}
                    >
                      <button
                        type="button"
                        disabled={off}
                        onClick={() => pick(day)}
                        onMouseEnter={() => setHover(day)}
                        aria-pressed={isStart || isEnd || isPicked}
                        aria-label={parseYmd(day).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' }) + (isBlocked ? ', unavailable' : '')}
                        className={cn(
                          'mx-auto grid h-10 w-10 place-items-center rounded-full text-sm font-medium transition-colors',
                          off ? 'cursor-not-allowed text-slate-600' : 'text-slate-200 hover:bg-white/[0.08]',
                          isBlocked && off && 'line-through decoration-slate-600',
                          day === today && !isStart && !isEnd && 'ring-1 ring-inset ring-white/20',
                          (isStart || isEnd) && 'bg-brand-gold-500 font-bold text-ink-950 hover:bg-brand-gold-500',
                          isPicked && 'bg-rose-500/80 font-bold text-white hover:bg-rose-500'
                        )}
                      >
                        {parseYmd(day).getDate()}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
      {mode === 'range' && (
        <p className="mt-3 text-center text-xs text-slate-500">
          {!checkIn
            ? 'Pick your check-in date'
            : !checkOut
              ? 'Now pick your check-out date'
              : `${nightsBetween(checkIn, checkOut)} night${nightsBetween(checkIn, checkOut) === 1 ? '' : 's'} selected`}
        </p>
      )}
    </div>
  );
}

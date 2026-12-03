'use client';

import React, { useId, useState } from 'react';
import { Bike, Car, Clock, Info, Leaf, Wallet } from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { Reveal } from '@/components/motion/Reveal';
import { cn, formatINR } from '@/lib/utils';

// Rough per-km assumptions used for the estimate (shown to the user below).
const RATES = {
  car: { solo: 7.8, shared: 2.2, co2: 0.16 },
  bike: { solo: 3.8, shared: 1.3, co2: 0.07 },
} as const;
const WORKDAYS = 22;

export function SavingsCalculator() {
  const [mode, setMode] = useState<'car' | 'bike'>('car');
  const [km, setKm] = useState(22);
  const sliderId = useId();

  const r = RATES[mode];
  const monthlyKm = km * 2 * WORKDAYS;
  const solo = Math.round(monthlyKm * r.solo);
  const shared = Math.round(monthlyKm * r.shared);
  const saving = solo - shared;
  const co2 = Math.round(monthlyKm * r.co2);
  const hours = Math.round((km * 0.4 * WORKDAYS) / 60);

  const cards = [
    { icon: Wallet, label: 'You could save', value: `${formatINR(saving)}/mo`, accent: 'text-brand-gold-400' },
    { icon: Leaf, label: 'CO₂ avoided', value: `${co2} kg/mo`, accent: 'text-emerald-400' },
    { icon: Clock, label: 'Less driving stress', value: `~${hours} hrs/mo`, accent: 'text-slate-200' },
  ];

  return (
    <section aria-labelledby="calc-title" className="section relative overflow-hidden border-y border-white/[0.06] bg-ink-900">
      <div className="bg-dot-matrix absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" aria-hidden="true" />
      <div className="container-x relative">
        <SectionHeading
          id="calc-title"
          eyebrow="Savings estimate"
          title="How much could you save?"
          description="Move the slider to your one-way distance. We'll estimate a month of office commuting, solo versus shared."
        />

        <Reveal>
          <div className="mx-auto max-w-4xl rounded-3xl border border-white/[0.07] bg-ink-850 p-6 shadow-card sm:p-10">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div role="radiogroup" aria-label="Vehicle" className="inline-grid grid-cols-2 gap-1 rounded-2xl bg-white/[0.04] p-1">
                {(['car', 'bike'] as const).map((m) => (
                  <button
                    key={m}
                    role="radio"
                    aria-checked={mode === m}
                    onClick={() => setMode(m)}
                    className={cn(
                      'flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-5 text-sm font-bold transition-all duration-300 ease-brand',
                      mode === m ? 'bg-white text-ink-950 shadow-sm' : 'text-slate-400 hover:text-white'
                    )}
                  >
                    {m === 'car' ? <Car className="h-4 w-4" /> : <Bike className="h-4 w-4" />}
                    {m === 'car' ? 'Car' : 'Bike'}
                  </button>
                ))}
              </div>
              <div className="text-left sm:text-right">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">One-way distance</p>
                <p className="font-display text-4xl font-extrabold text-white">
                  {km} <span className="text-lg font-bold text-slate-400">km</span>
                </p>
              </div>
            </div>

            <label htmlFor={sliderId} className="sr-only">One-way commute distance in kilometres</label>
            <input
              id={sliderId}
              type="range"
              min={3}
              max={60}
              value={km}
              onChange={(e) => setKm(Number(e.target.value))}
              className="mt-8 w-full cursor-pointer"
              style={{ '--fill': `${((km - 3) / (60 - 3)) * 100}%` } as React.CSSProperties}
              aria-valuetext={`${km} kilometres`}
            />
            <div className="mt-2 flex justify-between text-xs text-slate-600">
              <span>3 km</span>
              <span>60 km</span>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-3" aria-live="polite">
              {cards.map(({ icon: Icon, label, value, accent }) => (
                <div key={label} className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5">
                  <Icon className={cn('h-5 w-5', accent)} aria-hidden="true" />
                  <p className="mt-3 text-xs font-semibold text-slate-500">{label}</p>
                  <p className={cn('mt-1 font-display text-2xl font-extrabold', accent)}>{value}</p>
                </div>
              ))}
            </div>

            <p className="mt-6 flex items-start gap-2 text-xs leading-relaxed text-slate-500">
              <Info className="mt-0.5 h-3.5 w-3.5 flex-shrink-0" aria-hidden="true" />
              Estimate only: {WORKDAYS} working days, return trips, about ₹{r.solo}/km solo vs ₹{r.shared}/km
              shared for a {mode}. Solo cost {formatINR(solo)} vs shared {formatINR(shared)} a month. Your real
              savings depend on fuel prices, your route and how many people share.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

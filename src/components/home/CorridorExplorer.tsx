'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Clock, Info, MapPin, Navigation } from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { RouteLine } from '@/components/motion/RouteLine';
import { Reveal } from '@/components/motion/Reveal';
import { cn } from '@/lib/utils';

/**
 * Example Hyderabad commutes. Costs are rough ESTIMATES (solo cab vs. shared
 * fuel split) to show the idea — not live prices, availability or host counts.
 */
const ROUTES = [
  { id: 'r1', from: 'Ameerpet Metro', to: 'Cyber Towers, Hitech City', distance: '14 km', duration: '~26 min', solo: 340, shared: 65 },
  { id: 'r2', from: 'Miyapur / KPHB', to: 'Gachibowli', distance: '18 km', duration: '~32 min', solo: 420, shared: 75 },
  { id: 'r3', from: 'Secunderabad / Begumpet', to: 'Financial District', distance: '24 km', duration: '~42 min', solo: 560, shared: 95 },
  { id: 'r4', from: 'LB Nagar / Dilsukhnagar', to: 'Madhapur', distance: '26 km', duration: '~48 min', solo: 640, shared: 110 },
  { id: 'r5', from: 'Kondapur', to: 'Knowledge City / T-Hub', distance: '8 km', duration: '~16 min', solo: 220, shared: 40 },
];

const EASE = [0.22, 1, 0.36, 1] as const;

export function CorridorExplorer() {
  const [active, setActive] = useState(0);
  const route = ROUTES[active];
  const saving = Math.round(((route.solo - route.shared) / route.solo) * 100);

  return (
    <section aria-labelledby="routes-title" className="section relative">
      <div className="container-x">
        <SectionHeading
          id="routes-title"
          eyebrow="Example commutes"
          title={<>Same road, <span className="text-gradient-gold">a fraction of the cost</span></>}
          description="Pick a typical Hyderabad commute to see roughly what sharing a seat costs compared with riding solo."
        />

        {/* Route chips — swipeable on mobile */}
        <Reveal>
          <div role="tablist" aria-label="Example routes" className="no-scrollbar -mx-4 mb-8 flex snap-x gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0">
            {ROUTES.map((r, i) => (
              <button
                key={r.id}
                role="tab"
                aria-selected={i === active}
                aria-controls="route-panel"
                onClick={() => setActive(i)}
                className={cn(
                  'min-h-[44px] flex-shrink-0 snap-start rounded-full border px-4 text-sm font-semibold transition-all duration-300 ease-brand',
                  i === active
                    ? 'border-brand-gold-500 bg-brand-gold-500 text-slate-950 shadow-glow-gold'
                    : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/20 hover:text-white'
                )}
              >
                {r.from.split(' / ')[0]} → {r.to.split(',')[0]}
              </button>
            ))}
          </div>
        </Reveal>

        <Reveal>
          <div id="route-panel" role="tabpanel" className="relative overflow-hidden rounded-3xl border border-white/[0.07] bg-brand-dark-card/60 p-6 shadow-card sm:p-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={route.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4, ease: EASE }}
                className="grid gap-10 lg:grid-cols-2 lg:items-center"
              >
                <div className="flex gap-4">
                  <RouteLine vertical className="h-36 w-6 flex-shrink-0" />
                  <div className="flex flex-col justify-between">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-brand-gold-400">From</p>
                      <p className="font-display text-xl font-bold text-white sm:text-2xl">{route.from}</p>
                    </div>
                    <div className="flex flex-wrap gap-4 text-sm text-slate-400">
                      <span className="flex items-center gap-1.5"><Navigation className="h-4 w-4" aria-hidden="true" />{route.distance}</span>
                      <span className="flex items-center gap-1.5"><Clock className="h-4 w-4" aria-hidden="true" />{route.duration}</span>
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-brand-gold-400">To</p>
                      <p className="flex items-center gap-1.5 font-display text-xl font-bold text-white sm:text-2xl">
                        <MapPin className="h-5 w-5 text-brand-gold-500" aria-hidden="true" />
                        {route.to}
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5">
                      <p className="text-xs font-semibold text-slate-500">Solo cab (est.)</p>
                      <p className="mt-1 font-display text-3xl font-extrabold text-slate-300 line-through decoration-rose-500/60">₹{route.solo}</p>
                    </div>
                    <div className="rounded-2xl border border-brand-gold-500/30 bg-brand-gold-500/[0.07] p-5">
                      <p className="text-xs font-semibold text-brand-gold-400">Shared seat (est.)</p>
                      <p className="mt-1 font-display text-3xl font-extrabold text-white">₹{route.shared}</p>
                    </div>
                  </div>
                  <p className="mt-4 font-display text-lg font-bold text-emerald-400">Around {saving}% less per trip</p>
                  <p className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-slate-500">
                    <Info className="mt-0.5 h-3.5 w-3.5 flex-shrink-0" aria-hidden="true" />
                    Estimates for illustration only. Actual cost depends on the driver&apos;s fuel-split price, the
                    route and the number of co-riders. SharingWala caps prices so rides stay non-commercial.
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

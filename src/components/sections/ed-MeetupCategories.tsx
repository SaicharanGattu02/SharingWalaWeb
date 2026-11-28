'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Coffee, Laptop, Dumbbell, Music, Dice5, Utensils, Check } from 'lucide-react';
import { cn } from '@/lib/utils';

const CATEGORIES = [
  {
    id: 'coffee',
    name: 'Coffee & Cafes',
    icon: Coffee,
    blurb: 'Relaxed conversations over a cup — the easiest way to meet new people nearby.',
    ideas: ['Weekend coffee catch-ups', 'Work-from-cafe sessions', 'Book & podcast chats'],
  },
  {
    id: 'tech',
    name: 'Tech & Startup',
    icon: Laptop,
    blurb: 'Meet builders, founders and developers to swap ideas and side projects.',
    ideas: ['Demo-your-project evenings', 'AI & product discussions', 'Founder networking'],
  },
  {
    id: 'sports',
    name: 'Sports & Fitness',
    icon: Dumbbell,
    blurb: 'Find partners for a game or a morning run instead of going alone.',
    ideas: ['Badminton doubles', 'Weekend cricket', 'Morning runs & cycling'],
  },
  {
    id: 'music',
    name: 'Music & Jam',
    icon: Music,
    blurb: 'Bring an instrument or just your voice and make music with others.',
    ideas: ['Acoustic jam circles', 'Open-mic practice', 'Concert buddies'],
  },
  {
    id: 'games',
    name: 'Board Games',
    icon: Dice5,
    blurb: 'Strategy, party and card games — great for breaking the ice.',
    ideas: ['Catan & strategy nights', 'Codenames & party games', 'Chess meetups'],
  },
  {
    id: 'food',
    name: 'Foodies',
    icon: Utensils,
    blurb: 'Explore the city one plate at a time with fellow food lovers.',
    ideas: ['Street-food trails', 'Late-night chai & biryani', 'New restaurant hunts'],
  },
];

/** Interactive meetup categories: pick one to see what meetups look like. */
export function MeetupCategories() {
  const [active, setActive] = useState(CATEGORIES[0].id);
  const reduce = useReducedMotion();
  const current = CATEGORIES.find((c) => c.id === active) ?? CATEGORIES[0];
  const Icon = current.icon;

  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr] lg:items-stretch">
      <div role="tablist" aria-label="Meetup categories" className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {CATEGORIES.map((c) => {
          const CIcon = c.icon;
          const selected = c.id === active;
          return (
            <button
              key={c.id}
              type="button"
              role="tab"
              id={`tab-${c.id}`}
              aria-selected={selected}
              aria-controls="meetup-panel"
              onClick={() => setActive(c.id)}
              className={cn(
                'group flex min-h-[104px] flex-col items-start justify-between rounded-2xl border p-4 text-left transition-[transform,background-color,border-color,box-shadow] duration-300 ease-brand hover:-translate-y-0.5',
                selected
                  ? 'border-brand-gold-500/60 bg-brand-gold-500/10 shadow-glow-gold'
                  : 'border-white/[0.07] bg-brand-dark-card/60 hover:border-white/20'
              )}
            >
              <span
                className={cn(
                  'grid h-10 w-10 place-items-center rounded-xl transition-colors',
                  selected ? 'bg-brand-gold-500 text-slate-950' : 'bg-white/[0.06] text-brand-gold-400'
                )}
              >
                <CIcon className="h-5 w-5" />
              </span>
              <span className={cn('font-display text-sm font-bold sm:text-base', selected ? 'text-white' : 'text-slate-300')}>
                {c.name}
              </span>
            </button>
          );
        })}
      </div>

      <div
        id="meetup-panel"
        role="tabpanel"
        aria-labelledby={`tab-${current.id}`}
        className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-br from-brand-gold-500/[0.08] via-brand-dark-card/80 to-brand-dark-card p-6 sm:p-8 shadow-card"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-gold-500 text-slate-950">
              <Icon className="h-6 w-6" />
            </span>
            <h3 className="mt-5 font-display text-2xl font-extrabold text-white">{current.name}</h3>
            <p className="mt-2 text-slate-300">{current.blurb}</p>
            <p className="mt-6 text-xs font-bold uppercase tracking-[0.16em] text-slate-500">Ideas people host</p>
            <ul className="mt-3 space-y-2.5">
              {current.ideas.map((idea) => (
                <li key={idea} className="flex items-center gap-2.5 text-sm text-slate-200">
                  <span className="grid h-5 w-5 flex-shrink-0 place-items-center rounded-full bg-emerald-500/15 text-emerald-400">
                    <Check className="h-3 w-3" />
                  </span>
                  {idea}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-xs text-slate-500">
              Real meetups near you are listed in the app — anyone verified can host one.
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

'use client';

import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { Reveal } from '@/components/motion/Reveal';
import { SpotlightCard } from '@/components/motion/SpotlightCard';
import { cn } from '@/lib/utils';

export interface TimelineStep {
  step: string;
  title: string;
  desc: string;
  tag: string;
  icon: React.ReactNode;
}

/**
 * Vertical route timeline. On phones the route runs down the left edge;
 * on desktop it runs down the middle with steps alternating sides.
 * The gold line "drives" down the dotted route as you scroll (transform only).
 */
export function StepTimeline({ steps }: { steps: TimelineStep[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });

  return (
    <ol ref={ref} className="relative">
      {/* Dotted route */}
      <div
        aria-hidden="true"
        className="absolute bottom-6 left-[23px] top-6 border-l-2 border-dashed border-white/10 md:left-1/2 md:-translate-x-1/2"
      />
      {/* Gold progress driving along the route */}
      <motion.div
        aria-hidden="true"
        style={{ scaleY: reduce ? 1 : progress }}
        className="absolute bottom-6 left-[23px] top-6 w-[2px] origin-top bg-gradient-to-b from-brand-gold-400 via-brand-gold-500 to-emerald-400 md:left-1/2 md:-translate-x-1/2"
      />

      {steps.map((s, i) => {
        const onRight = i % 2 === 1;
        return (
          <li key={s.step} className="relative grid grid-cols-[48px_1fr] gap-4 pb-8 last:pb-0 sm:gap-6 md:grid-cols-2 md:gap-20 md:pb-14">
            {/* Stop on the route */}
            <div className="relative z-10 md:absolute md:left-1/2 md:top-6 md:-translate-x-1/2">
              <span className="grid h-12 w-12 place-items-center rounded-full border border-brand-gold-500/50 bg-brand-dark-bg font-display text-sm font-extrabold text-brand-gold-400 shadow-glow-gold">
                <span className="sr-only">Step </span>
                {s.step}
              </span>
            </div>

            <Reveal className={cn('md:col-start-1 md:row-start-1', onRight && 'md:col-start-2')}>
              <SpotlightCard className="p-6 sm:p-7">
                <div className="mb-5 flex items-center justify-between gap-3">
                  <span className="grid h-12 w-12 place-items-center rounded-xl border border-white/[0.07] bg-brand-dark-surface">
                    {s.icon}
                  </span>
                  <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-slate-300">
                    {s.tag}
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold text-white sm:text-2xl">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400 sm:text-base">{s.desc}</p>
              </SpotlightCard>
            </Reveal>
          </li>
        );
      })}
    </ol>
  );
}

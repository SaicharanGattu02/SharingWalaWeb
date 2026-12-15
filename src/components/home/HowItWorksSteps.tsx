'use client';

import { useMotionPreference } from '@/components/motion/useMotionPreference';

import React, { useRef } from 'react';
import {HeroMap} from './HeroMap';
import Link from 'next/link';
import { motion, useScroll, useSpring } from 'framer-motion';
import { ArrowRight, Download, Route, Search, ShieldCheck } from 'lucide-react';
import { Reveal } from '@/components/motion/Reveal';

const EASE = [0.22, 1, 0.36, 1] as const;

const STEPS = [
  { icon: Download, title: 'Download & sign in', body: 'Get the free app and sign in with your mobile number and a one-time code. No paperwork for passengers.' },
  { icon: Route, title: 'Add your route', body: 'Ride as a passenger or offer your empty seats. Drivers upload their licence once for verification.' },
  { icon: Search, title: 'Match & coordinate', body: 'Find rides by time and route. Agree on pickup points with in-app chat or calls — numbers stay private.' },
  { icon: ShieldCheck, title: 'Ride & split the fuel', body: 'Travel with SOS protection, share the fuel cost fairly, and rate your co-riders afterwards.' },
];

/** Sticky heading on the left, a timeline on the right that fills as you scroll. */
export function HowItWorksSteps() {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useMotionPreference();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 55%'] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  return (
    <section aria-labelledby="steps-title" className="section relative border-t border-white/[0.06] bg-ink-900">
      <div className="container-x grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Reveal y={8}>
            <p className="eyebrow mb-4">How it works</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 id="steps-title" className="text-balance font-display text-3xl font-bold leading-[1.1] text-white sm:text-4xl lg:text-5xl">
              From download to your first shared ride in minutes
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 max-w-md text-pretty text-base leading-relaxed text-slate-400 sm:text-lg">
              Four simple steps. Passengers can book straight away; drivers get verified before they publish rides.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <Link
              href="/how-it-works"
              className="mt-7 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-brand-gold-400 transition-colors hover:text-brand-gold-300"
            >
              Read the full guide <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
          <div className="mt-8 max-w-sm"><HeroMap/></div>
        </div>

        <ol ref={ref} className="relative space-y-4">
          {/* Track + scroll-linked fill */}
          <span aria-hidden="true" className="absolute bottom-8 left-[27px] top-8 w-px bg-white/[0.08]" />
          <motion.span
            aria-hidden="true"
            style={{ scaleY: reduce ? 1 : fill }}
            className="absolute bottom-8 left-[27px] top-8 w-px origin-top bg-brand-gold-500"
          />

          {STEPS.map(({ icon: Icon, title, body }, i) => (
            <motion.li
              key={title}
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px 0px -15% 0px' }}
              transition={{ duration: 0.6, ease: EASE }}
              className="relative flex gap-5 rounded-2xl p-1 sm:gap-6"
            >
              <span className="relative z-10 grid h-14 w-14 flex-shrink-0 place-items-center rounded-2xl border border-white/[0.1] bg-ink-850 text-brand-gold-400 shadow-card">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <div className="flex-1 rounded-2xl border border-white/[0.06] bg-ink-850/60 p-5 sm:p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Step {i + 1}</p>
                <h3 className="mt-1.5 font-display text-lg font-semibold text-white sm:text-xl">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400 sm:text-[15px]">{body}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

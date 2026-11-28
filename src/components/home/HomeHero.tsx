'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Bike, Car, MessageCircle, ShieldCheck, Smartphone, Sparkles, Vibrate } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Magnetic } from '@/components/motion/Magnetic';
import { RouteLine } from '@/components/motion/RouteLine';

const EASE = [0.22, 1, 0.36, 1] as const;

const trust = [
  { icon: ShieldCheck, label: 'Admin-verified drivers' },
  { icon: Vibrate, label: 'Shake-to-SOS safety' },
  { icon: MessageCircle, label: 'Private in-app calls' },
];

/** Illustrative app preview built in HTML/CSS (no stock photos, no real users). */
function AppPreview() {
  const reduce = useReducedMotion();
  return (
    <div className="relative mx-auto w-full max-w-[340px] sm:max-w-[360px]" aria-hidden="true">
      {/* Glow behind the phone */}
      <div className="absolute -inset-10 rounded-full bg-brand-gold-500/15 blur-3xl" />

      {/* Phone frame */}
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 40, rotate: -4 }}
        animate={{ opacity: 1, y: 0, rotate: -2 }}
        transition={{ duration: 1, ease: EASE, delay: 0.25 }}
        className="relative rounded-[2.6rem] border border-white/10 bg-gradient-to-b from-[#1a2230] to-[#0d121b] p-3 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)]"
      >
        <div className="relative overflow-hidden rounded-[2.1rem] border border-white/[0.06] bg-[#0B0F17] px-4 pb-6 pt-8">
          <div className="absolute left-1/2 top-2.5 h-5 w-24 -translate-x-1/2 rounded-full bg-black/80" />

          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">Your commute</p>
          <p className="mt-1 font-display text-lg font-bold text-white">Offer a ride</p>

          {/* Mode switch */}
          <div className="mt-4 grid grid-cols-2 gap-2 rounded-xl bg-white/[0.04] p-1 text-xs font-bold">
            <span className="flex items-center justify-center gap-1.5 rounded-lg bg-brand-gold-500 py-2 text-slate-950">
              <Car className="h-3.5 w-3.5" /> Carpool
            </span>
            <span className="flex items-center justify-center gap-1.5 rounded-lg py-2 text-slate-400">
              <Bike className="h-3.5 w-3.5" /> Bikepool
            </span>
          </div>

          {/* Route card with the signature route line */}
          <div className="mt-4 rounded-2xl border border-white/[0.07] bg-white/[0.03] p-4">
            <div className="flex gap-3">
              <RouteLine vertical className="h-[88px] w-5 flex-shrink-0" />
              <div className="flex flex-1 flex-col justify-between py-0.5">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-brand-gold-400">From</p>
                  <p className="text-sm font-semibold text-white">Your home</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-brand-gold-400">To</p>
                  <p className="text-sm font-semibold text-white">Your office</p>
                </div>
              </div>
            </div>
          </div>

          {/* Seats */}
          <div className="mt-3 flex items-center justify-between rounded-2xl border border-white/[0.07] bg-white/[0.03] px-4 py-3">
            <span className="text-xs font-semibold text-slate-300">Seats to share</span>
            <span className="flex gap-1.5">
              {[0, 1, 2, 3].map((i) => (
                <span key={i} className={`h-6 w-6 rounded-md ${i < 3 ? 'bg-brand-gold-500/80' : 'bg-white/10'}`} />
              ))}
            </span>
          </div>

          <div className="mt-4 flex h-11 items-center justify-center rounded-xl bg-brand-gold-500 text-sm font-extrabold text-slate-950">
            Publish ride
          </div>
        </div>
      </motion.div>

      {/* Floating chips */}
      <motion.div
        initial={reduce ? false : { opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: EASE, delay: 0.8 }}
        className="absolute -left-4 top-24 sm:-left-12"
      >
        <div className="flex animate-float items-center gap-2 rounded-2xl border border-white/10 bg-[#121a26]/90 px-3 py-2 text-xs font-bold text-white shadow-card backdrop-blur">
          <ShieldCheck className="h-4 w-4 text-emerald-400" /> Verified driver
        </div>
      </motion.div>
      <motion.div
        initial={reduce ? false : { opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: EASE, delay: 1 }}
        className="absolute -right-3 bottom-28 sm:-right-10"
      >
        <div className="flex animate-float items-center gap-2 rounded-2xl border border-white/10 bg-[#121a26]/90 px-3 py-2 text-xs font-bold text-white shadow-card backdrop-blur [animation-delay:1.5s]">
          <Sparkles className="h-4 w-4 text-brand-gold-400" /> Split fuel, not profit
        </div>
      </motion.div>
    </div>
  );
}

export function HomeHero() {
  const reduce = useReducedMotion();
  const words = ['Share', 'the', 'ride.'];

  return (
    <section aria-labelledby="hero-title" className="grain relative overflow-hidden pb-20 pt-32 sm:pt-36 lg:pb-28 lg:pt-44">
      <div className="aurora" aria-hidden="true" />
      <div
        className="bg-grid-subtle absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_25%,transparent_70%)]"
        aria-hidden="true"
      />

      <div className="container-x relative z-10 grid items-center gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
        <div className="text-center lg:text-left">
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="eyebrow mb-6 justify-center lg:justify-start"
          >
            Carpool &amp; bikepool for daily commuters
          </motion.p>

          <h1 id="hero-title" className="font-display text-[2.75rem] font-extrabold leading-[0.98] tracking-tight text-white sm:text-6xl lg:text-7xl">
            <span className="sr-only">Share the ride. Split the cost.</span>
            <span aria-hidden="true" className="block">
              {words.map((w, i) => (
                <motion.span
                  key={w}
                  className="mr-[0.22em] inline-block"
                  initial={reduce ? false : { opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: EASE, delay: 0.1 + i * 0.08 }}
                >
                  {w}
                </motion.span>
              ))}
            </span>
            <motion.span
              aria-hidden="true"
              className="text-gradient-gold block"
              initial={reduce ? false : { opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.4 }}
            >
              Split the cost.
            </motion.span>
          </h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.55 }}
            className="mx-auto mt-6 max-w-xl text-pretty text-base leading-relaxed text-slate-400 sm:text-lg lg:mx-0"
          >
            SharingWala connects verified commuters going the same way. Share empty seats, split only the fuel,
            and travel safer with SOS, private calling and women-only rides.
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.65 }}
            className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center lg:justify-start"
          >
            <Magnetic>
              <Button href="/download" size="lg" className="w-full sm:w-auto" leftIcon={<Smartphone className="h-5 w-5" />}>
                Download the app
              </Button>
            </Magnetic>
            <Button href="/how-it-works" variant="secondary" size="lg" rightIcon={<ArrowRight className="h-4 w-4" />}>
              See how it works
            </Button>
          </motion.div>

          <motion.ul
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.85 }}
            className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm text-slate-400 lg:justify-start"
          >
            {trust.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2">
                <Icon className="h-4 w-4 text-brand-gold-500" aria-hidden="true" />
                {label}
              </li>
            ))}
          </motion.ul>
        </div>

        <AppPreview />
      </div>
    </section>
  );
}

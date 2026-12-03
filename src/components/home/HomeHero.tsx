import React from 'react';
import { ArrowRight, Bike, Car, MessageCircle, ShieldCheck, Smartphone, Vibrate } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Magnetic } from '@/components/motion/Magnetic';
import { HeroMap } from './HeroMap';

const trust = [
  { icon: ShieldCheck, label: 'Admin-verified drivers' },
  { icon: Vibrate, label: 'Shake-to-SOS' },
  { icon: MessageCircle, label: 'Number stays private' },
];

const modes = [
  { icon: Car, title: 'Carpool', text: 'Share empty car seats', href: '#ride-modes' },
  { icon: Bike, title: 'Bikepool', text: 'Quick two-wheeler rides', href: '#ride-modes' },
];

/** Entrance delay for the CSS animations (they run before JavaScript loads). */
const delay = (s: number): React.CSSProperties => ({ animationDelay: `${s}s` });

/** One line of the headline, sliding up from behind a mask. */
function Line({ children, at, className }: { children: React.ReactNode; at: number; className?: string }) {
  return (
    <span className="block overflow-hidden pb-[0.08em]">
      <span className={`anim-line block ${className ?? ''}`} style={delay(at)}>
        {children}
      </span>
    </span>
  );
}

/**
 * Home hero. Server-rendered with CSS entrance animations so the first screen
 * is visible immediately, even on slow connections; reduced-motion users get
 * the final state straight away (see globals.css).
 */
export function HomeHero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden pb-20 pt-28 sm:pt-32 lg:pb-28 lg:pt-40">
      <div className="aurora" aria-hidden="true" />
      <div
        className="bg-grid-subtle absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]"
        aria-hidden="true"
      />

      <div className="container-x relative z-10 grid items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-12">
        <div className="text-center lg:text-left">
          <p
            style={delay(0)}
            className="anim-rise mb-7 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] py-1 pl-1 pr-3.5 text-xs font-medium text-slate-300"
          >
            <span className="rounded-full bg-brand-gold-500 px-2 py-0.5 text-[11px] font-semibold text-ink-950">Free</span>
            Carpool &amp; bikepool for daily commuters
          </p>

          <h1
            id="hero-title"
            className="font-display text-[2.6rem] font-bold leading-[1.02] tracking-[-0.035em] text-white sm:text-6xl lg:text-[4.4rem]"
          >
            <Line at={0.1}>Share the ride.</Line>
            <Line at={0.22} className="text-gradient-gold">
              Split the cost.
            </Line>
          </h1>

          <p
            style={delay(0.45)}
            className="anim-rise mx-auto mt-6 max-w-xl text-pretty text-base leading-relaxed text-slate-400 sm:text-lg lg:mx-0"
          >
            SharingWala connects verified commuters going the same way. Offer your empty seats or find a ride, split
            only the fuel, and travel with safety built into every trip.
          </p>

          <div
            style={delay(0.55)}
            className="anim-rise mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center lg:justify-start"
          >
            <Magnetic strength={0.15}>
              <Button href="/download" size="lg" className="w-full sm:w-auto" leftIcon={<Smartphone className="h-5 w-5" />}>
                Download the app
              </Button>
            </Magnetic>
            <Button href="/how-it-works" variant="secondary" size="lg" rightIcon={<ArrowRight className="h-4 w-4" />}>
              How it works
            </Button>
          </div>

          {/* Ride modes */}
          <ul style={delay(0.65)} className="anim-rise mx-auto mt-8 grid max-w-md grid-cols-2 gap-3 lg:mx-0">
            {modes.map(({ icon: Icon, title, text, href }) => (
              <li key={title}>
                <a
                  href={href}
                  className="group flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-ink-850/80 p-3 text-left transition-[border-color,background-color] duration-200 hover:border-white/20 hover:bg-ink-800"
                >
                  <span className="grid h-10 w-10 flex-shrink-0 place-items-center rounded-xl bg-white/[0.05] text-brand-gold-400 transition-colors group-hover:bg-brand-gold-500 group-hover:text-ink-950">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-white">{title}</span>
                    <span className="block truncate text-xs text-slate-400">{text}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <ul
            style={delay(0.85)}
            className="anim-fade mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-slate-400 lg:justify-start"
          >
            {trust.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2">
                <Icon className="h-4 w-4 text-slate-500" aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>
        </div>

        <HeroMap />
      </div>
    </section>
  );
}

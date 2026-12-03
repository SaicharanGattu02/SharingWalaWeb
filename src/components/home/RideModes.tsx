import React from 'react';
import { ArrowRight, Bike, Car, Check } from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { StaggerGroup, StaggerItem } from '@/components/motion/Reveal';
import { TiltCard } from '@/components/motion/TiltCard';
import { Button } from '@/components/ui/Button';

const MODES = [
  {
    icon: Car,
    name: 'Carpool',
    tagline: 'Comfortable shared car rides for longer commutes.',
    points: [
      'Offer your free seats on a route you already drive',
      'Book a seat and split only the fuel and tolls',
      'Women-only rides for added comfort',
      'Cost-sharing only — no commercial fares',
    ],
  },
  {
    icon: Bike,
    name: 'Bikepool',
    tagline: 'Fast, low-cost rides through city traffic.',
    points: [
      'Share your pillion seat on the way to work',
      'Ideal for metro-to-office and short hops',
      'The lowest cost per kilometre',
      'Same verification and SOS as carpool',
    ],
  },
];

/** Carpool / bikepool overview with both roles: offering and finding a ride. */
export function RideModes() {
  return (
    <section id="ride-modes" aria-labelledby="modes-title" className="section relative scroll-mt-20">
      <div className="container-x">
        <SectionHeading
          id="modes-title"
          eyebrow="Two ways to ride"
          title="Car or bike, driver or passenger"
          description="Use SharingWala the way that suits your day. Offer the seats you already have, or find someone heading your way."
        />

        <StaggerGroup className="grid gap-5 md:grid-cols-2">
          {MODES.map(({ icon: Icon, name, tagline, points }) => (
            <StaggerItem key={name}>
              <TiltCard className="h-full">
                <article className="flex h-full flex-col rounded-3xl border border-white/[0.08] bg-ink-850 p-7 shadow-card sm:p-9">
                  <div className="flex items-center justify-between">
                    <span className="grid h-14 w-14 place-items-center rounded-2xl bg-brand-gold-500/10 text-brand-gold-400 ring-1 ring-inset ring-brand-gold-500/20">
                      <Icon className="h-7 w-7" aria-hidden="true" />
                    </span>
                    <span className="rounded-full border border-white/10 px-3 py-1 text-xs font-medium text-slate-400">
                      Offer or find
                    </span>
                  </div>
                  <h3 className="mt-7 font-display text-2xl font-bold text-white sm:text-3xl">{name}</h3>
                  <p className="mt-2 text-slate-400">{tagline}</p>
                  <ul className="mt-7 space-y-3">
                    {points.map((p) => (
                      <li key={p} className="flex items-start gap-3 text-sm text-slate-300 sm:text-[15px]">
                        <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-brand-gold-400" aria-hidden="true" />
                        {p}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex flex-wrap gap-3 pt-9">
                    <Button href="/download" size="md">
                      Get started
                    </Button>
                    <Button href="/how-it-works" variant="ghost" size="md" rightIcon={<ArrowRight className="h-4 w-4" />}>
                      Learn more
                    </Button>
                  </div>
                </article>
              </TiltCard>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}

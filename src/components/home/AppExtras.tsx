import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Clapperboard,
  PictureInPicture2,
  Repeat,
  Sparkles,
  SquareParking,
  Video,
} from 'lucide-react';
import { Reveal, StaggerGroup, StaggerItem } from '@/components/motion/Reveal';

const EXTRAS = [
  { icon: Sparkles, title: 'Wala AI', text: 'Ask in English, Telugu, Hindi, Tenglish or Hinglish' },
  { icon: SquareParking, title: 'Parking', text: 'Book by the hour, week or month, or rent out your space' },
  { icon: Repeat, title: 'Recurring commutes', text: 'Set your daily route once' },
  { icon: PictureInPicture2, title: 'Live tracking', text: 'Follow the trip, even picture-in-picture' },
  { icon: Video, title: 'Voice & video calls', text: 'Without sharing your number' },
  { icon: Clapperboard, title: 'Plans & trip reels', text: 'Find people and places for the weekend' },
];

/** A compact pointer to the rest of the app's features (full list on /features). */
export function AppExtras() {
  return (
    <section aria-labelledby="extras-title" className="section relative border-t border-white/[0.06]">
      <div className="container-x">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <Reveal>
            <p className="eyebrow mb-3">Also in the app</p>
            <h2 id="extras-title" className="text-balance font-display text-2xl font-bold text-white sm:text-3xl">
              More than a ride-share
            </h2>
          </Reveal>
          <Reveal delay={0.05}>
            <Link
              href="/features"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-gold-400 hover:text-brand-gold-300"
            >
              See all features <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
        <StaggerGroup className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {EXTRAS.map(({ icon: Icon, title, text }) => (
            <StaggerItem key={title}>
              <div className="flex h-full items-center gap-4 rounded-2xl border border-white/[0.08] bg-ink-850 p-4">
                <span className="grid h-10 w-10 flex-shrink-0 place-items-center rounded-xl bg-white/[0.04] text-brand-gold-400 ring-1 ring-inset ring-white/[0.08]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <h3 className="font-display text-sm font-semibold text-white">{title}</h3>
                  <p className="text-sm text-slate-400">{text}</p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}

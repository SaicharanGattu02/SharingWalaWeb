import React from 'react';
import { showcaseStats, type PublicStats } from '@/lib/api';
import { CountUp } from '@/components/motion/CountUp';
import { StaggerGroup, StaggerItem } from '@/components/motion/Reveal';

/**
 * Real platform numbers from the SharingWala API. Hidden until enough of them
 * pass the minimums in lib/api.ts (STATS_MINIMUMS). Never shows placeholders.
 */
export function StatsStrip({ stats }: { stats: PublicStats | null }) {
  const items = showcaseStats(stats, {
    members: 'Members',
    verifiedDrivers: 'Verified drivers',
    ridesShared: 'Rides shared',
    seatsBooked: 'Seats booked',
    activeCommunities: 'Communities',
  });
  if (items.length === 0) return null;

  return (
    <section aria-label="SharingWala in numbers" className="relative border-y border-white/[0.06] bg-ink-900">
      <StaggerGroup className="container-x grid grid-cols-2 divide-white/[0.06] py-4 sm:flex sm:flex-wrap sm:justify-center sm:divide-x">
        {items.map(({ label, value }) => (
          <StaggerItem key={label} className="flex flex-col items-center px-6 py-6 text-center sm:px-10 lg:px-14">
            <CountUp value={value} className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl" />
            <span className="mt-1.5 text-xs font-medium uppercase tracking-[0.14em] text-slate-500">{label}</span>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </section>
  );
}

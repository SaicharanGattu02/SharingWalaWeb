import React from 'react';
import { CountUp } from '@/components/motion/CountUp';
import { StaggerGroup, StaggerItem } from '@/components/motion/Reveal';
import { showcaseStats, type PublicStats } from '@/lib/api';

const LABELS = {
  verifiedDrivers: 'Verified drivers',
  ridesShared: 'Rides offered',
  seatsBooked: 'Seats booked',
  activeCommunities: 'Active communities',
};

/** True when the explore page has numbers worth showing (see lib/api.ts). */
export function hasLiveStats(stats: PublicStats | null) {
  return showcaseStats(stats, LABELS).length > 0;
}

/**
 * Real platform numbers from the SharingWala API. Hidden until enough of them
 * pass the minimums in lib/api.ts (STATS_MINIMUMS).
 */
export function LiveStats({ stats }: { stats: PublicStats | null }) {
  const items = showcaseStats(stats, LABELS);
  if (items.length === 0) return null;

  return (
    <StaggerGroup className="mx-auto grid max-w-4xl grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
      {items.map((item) => (
        <StaggerItem key={item.label} className="rounded-2xl border border-white/[0.08] bg-ink-850 p-5 text-center shadow-card">
          <CountUp value={item.value} className="block font-display text-3xl font-bold text-white sm:text-4xl" />
          <span className="mt-1 block text-xs font-semibold uppercase tracking-wider text-slate-400">{item.label}</span>
        </StaggerItem>
      ))}
    </StaggerGroup>
  );
}

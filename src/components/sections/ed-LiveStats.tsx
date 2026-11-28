import React from 'react';
import { CountUp } from '@/components/motion/CountUp';
import { StaggerGroup, StaggerItem } from '@/components/motion/Reveal';
import type { PublicStats } from '@/lib/api';

/**
 * Real platform numbers from the SharingWala API. Each figure is shown only
 * when it is greater than zero; with no data the whole strip is hidden.
 */
export function LiveStats({ stats }: { stats: PublicStats | null }) {
  if (!stats) return null;
  const items = [
    { value: stats.verifiedDrivers, label: 'Verified drivers' },
    { value: stats.ridesShared, label: 'Rides offered' },
    { value: stats.seatsBooked, label: 'Seats booked' },
    { value: stats.activeCommunities, label: 'Active communities' },
  ].filter((i) => Number.isFinite(i.value) && i.value > 0);
  if (items.length === 0) return null;

  return (
    <StaggerGroup className="mx-auto grid max-w-4xl grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
      {items.map((item) => (
        <StaggerItem
          key={item.label}
          className="rounded-2xl border border-white/[0.07] bg-brand-dark-card/60 p-5 text-center shadow-card"
        >
          <CountUp value={item.value} className="block font-display text-3xl font-extrabold text-white sm:text-4xl" />
          <span className="mt-1 block text-xs font-semibold uppercase tracking-wider text-slate-400">{item.label}</span>
        </StaggerItem>
      ))}
    </StaggerGroup>
  );
}

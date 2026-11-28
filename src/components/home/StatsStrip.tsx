import React from 'react';
import { BadgeCheck, Building2, Route, Ticket, Users } from 'lucide-react';
import type { PublicStats } from '@/lib/api';
import { CountUp } from '@/components/motion/CountUp';
import { StaggerGroup, StaggerItem } from '@/components/motion/Reveal';

/**
 * Real platform numbers from the SharingWala API. Rendered only when the API
 * returned data; any stat that is 0 is hidden. Never shows placeholder numbers.
 */
export function StatsStrip({ stats }: { stats: PublicStats | null }) {
  if (!stats) return null;

  const items = [
    { icon: Users, label: 'Members', value: stats.members },
    { icon: BadgeCheck, label: 'Verified drivers', value: stats.verifiedDrivers },
    { icon: Route, label: 'Rides shared', value: stats.ridesShared },
    { icon: Ticket, label: 'Seats booked', value: stats.seatsBooked },
    { icon: Building2, label: 'Communities', value: stats.activeCommunities },
  ].filter((s) => Number.isFinite(s.value) && s.value > 0);

  if (items.length === 0) return null;

  return (
    <section aria-label="SharingWala in numbers" className="relative border-y border-white/[0.06] bg-white/[0.015]">
      <StaggerGroup className="container-x flex flex-wrap items-center justify-center gap-x-10 gap-y-8 py-10 sm:gap-x-16">
        {items.map(({ icon: Icon, label, value }) => (
          <StaggerItem key={label} className="flex min-w-[120px] flex-col items-center text-center">
            <Icon className="mb-2 h-5 w-5 text-brand-gold-500" aria-hidden="true" />
            <CountUp value={value} className="font-display text-3xl font-extrabold text-white sm:text-4xl" />
            <span className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">{label}</span>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </section>
  );
}

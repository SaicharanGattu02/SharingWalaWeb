'use client';

import React from 'react';
import Link from 'next/link';
import { BadgeCheck, Bike, Car, Clock, Star, Users } from 'lucide-react';
import { REQUEST_LABEL, type Ride } from '@/lib/sw/rides';
import { inr } from '@/lib/sw/homestay';
import { cn } from '@/lib/utils';

export function ModeIcon({ mode, className }: { mode: Ride['mode']; className?: string }) {
  const Icon = mode === 'bikepool' ? Bike : Car;
  return <Icon className={cn('h-4 w-4', className)} aria-hidden="true" />;
}

export function DriverAvatar({ ride, className }: { ride: Pick<Ride, 'driverName' | 'driverAvatar'>; className?: string }) {
  const initials = ride.driverName
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0])
    .join('');
  // Placeholder stock photos from the API are not real drivers: show initials instead.
  const real = ride.driverAvatar && !ride.driverAvatar.includes('images.unsplash.com');
  return real ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={ride.driverAvatar} alt="" className={cn('rounded-full object-cover', className)} />
  ) : (
    <span className={cn('grid place-items-center rounded-full bg-brand-gold-500/15 font-bold uppercase text-brand-gold-400', className)}>
      {initials || 'SW'}
    </span>
  );
}

/** From → To with a vertical connector. */
export function RouteLine({ from, to, fromTime, className }: { from: string; to: string; fromTime?: string; className?: string }) {
  return (
    <div className={cn('flex gap-3', className)}>
      <div className="flex flex-col items-center pt-1.5" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full border-2 border-brand-gold-400" />
        <span className="my-1 w-px flex-1 bg-gradient-to-b from-brand-gold-400/60 to-emerald-400/60" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
      </div>
      <div className="min-w-0 flex-1 space-y-3">
        <p className="min-w-0">
          {fromTime && <span className="mr-2 text-sm font-bold text-white">{fromTime}</span>}
          <span className="text-[15px] font-semibold text-slate-200">{from}</span>
        </p>
        <p className="text-[15px] font-semibold text-slate-200">{to}</p>
      </div>
    </div>
  );
}

export function RequestPill({ status, className }: { status?: string; className?: string }) {
  const s = REQUEST_LABEL[String(status || '').toLowerCase()];
  if (!s) return null;
  return <span className={cn('inline-flex rounded-full border px-2.5 py-1 text-xs font-bold', s.tone, className)}>{s.label}</span>;
}

export function Price({ ride, className }: { ride: Pick<Ride, 'isFree' | 'pricePerSeat' | 'scheduleOnly'>; className?: string }) {
  if (ride.scheduleOnly) return <span className="text-sm font-semibold text-slate-300">Recurring route</span>;
  return (
    <span className={cn('font-display font-extrabold text-white', className)}>
      {ride.isFree ? 'Free' : inr(ride.pricePerSeat)}
      {!ride.isFree && <span className="ml-1 text-xs font-semibold text-slate-500">/ seat</span>}
    </span>
  );
}

export function RideCard({ ride, href }: { ride: Ride; href: string }) {
  const full = ride.availableSeats <= 0;
  const status = (ride.bookingStatus !== 'none' && ride.bookingStatus) || (ride.requestStatus !== 'none' ? ride.requestStatus : undefined);
  return (
    <Link
      href={href}
      className="group block rounded-3xl border border-white/[0.08] bg-ink-850 p-5 transition hover:-translate-y-0.5 hover:border-brand-gold-500/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold-500/60"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-400">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.05] px-2.5 py-1">
            <ModeIcon mode={ride.mode} className="h-3.5 w-3.5" /> {ride.mode === 'bikepool' ? 'Bike' : 'Car'}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" /> {ride.date}
          </span>
          {ride.isWomenOnly && <span className="rounded-full bg-pink-500/10 px-2.5 py-1 text-pink-300">Women only</span>}
        </div>
        {status ? <RequestPill status={status} /> : <Price ride={ride} className="text-lg" />}
      </div>

      <RouteLine className="mt-4" from={ride.origin} to={ride.destination} fromTime={ride.departureTime} />

      <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/[0.06] pt-4">
        <div className="flex min-w-0 items-center gap-3">
          <DriverAvatar ride={ride} className="h-9 w-9 text-xs" />
          <div className="min-w-0">
            <p className="flex items-center gap-1 truncate text-sm font-semibold text-white">
              {ride.driverName}
              {ride.isVerified && <BadgeCheck className="h-4 w-4 flex-shrink-0 text-emerald-400" aria-label="Verified driver" />}
            </p>
            <p className="flex items-center gap-1 text-xs text-slate-500">
              {ride.rating > 0 && (
                <>
                  <Star className="h-3 w-3 fill-amber-400 text-amber-400" aria-hidden="true" /> {ride.rating.toFixed(1)} ·
                </>
              )}
              <span className="truncate">{ride.vehicleName}</span>
            </p>
          </div>
        </div>
        <span className={cn('inline-flex flex-shrink-0 items-center gap-1.5 text-xs font-semibold', full ? 'text-rose-300' : 'text-slate-400')}>
          <Users className="h-3.5 w-3.5" aria-hidden="true" />
          {ride.scheduleOnly ? 'View schedule' : full ? 'Full' : `${ride.availableSeats} seat${ride.availableSeats === 1 ? '' : 's'} left`}
        </span>
      </div>
    </Link>
  );
}

'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { BedDouble, CalendarDays, ChevronLeft, ChevronRight, Home, MapPin, Star, Users } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Avatar } from '@/components/layout/AccountMenu';
import {
  STATUS_TONE,
  fmtDate,
  inr,
  stayTypeLabel,
  type Booking,
  type BookingStatus,
  type Stay,
} from '@/lib/sw/homestay';

export function Photo({ src, alt, className, icon }: { src?: string | null; alt: string; className?: string; icon?: React.ReactNode }) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) {
    return (
      <div className={cn('grid place-items-center bg-gradient-to-br from-brand-gold-500/20 via-ink-800 to-ink-900', className)} aria-label={alt} role="img">
        {icon ?? <Home className="h-10 w-10 text-brand-gold-400/70" aria-hidden="true" />}
      </div>
    );
  }
  return (
    // Host photos come from the API host; next/image would need every host whitelisted.
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} className={cn('object-cover', className)} />
  );
}

export function RatingBadge({ stay, className }: { stay: Pick<Stay, 'rating' | 'ratingCount' | 'isNew'>; className?: string }) {
  if (stay.rating === null) {
    return (
      <span className={cn('inline-flex items-center gap-1 text-sm font-semibold text-brand-gold-400', className)}>
        <Star className="h-3.5 w-3.5 fill-current" aria-hidden="true" /> New
      </span>
    );
  }
  return (
    <span className={cn('inline-flex items-center gap-1 text-sm font-semibold text-white', className)}>
      <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
      {stay.rating.toFixed(1)}
      <span className="font-normal text-slate-500">({stay.ratingCount})</span>
    </span>
  );
}

/** Photo-first listing card with a swipeable image strip. */
export function StayCard({ stay, href, nights }: { stay: Stay; href: string; nights?: number }) {
  const [i, setI] = useState(0);
  const imgs = stay.images.length ? stay.images : [null];
  const step = (d: number) => (e: React.MouseEvent) => {
    e.preventDefault();
    setI((v) => (v + d + imgs.length) % imgs.length);
  };
  return (
    <Link href={href} className="group block rounded-3xl focus-visible:outline-offset-4">
      <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-ink-800">
        <Photo src={imgs[i]} alt={stay.title} className="h-full w-full transition-transform duration-500 ease-brand group-hover:scale-[1.04]" />
        <div className="on-dark absolute left-3 top-3 flex gap-1.5">
          <span className="rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur">
            {stayTypeLabel(stay.stayType)}
          </span>
          {stay.isNew && <span className="rounded-full bg-brand-gold-500 px-2.5 py-1 text-[11px] font-bold text-ink-950">New</span>}
        </div>
        {imgs.length > 1 && (
          <>
            <button
              type="button"
              onClick={step(-1)}
              aria-label="Previous photo"
              className="absolute left-2 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-slate-900 opacity-0 shadow transition-opacity group-hover:opacity-100 focus:opacity-100"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={step(1)}
              aria-label="Next photo"
              className="absolute right-2 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-slate-900 opacity-0 shadow transition-opacity group-hover:opacity-100 focus:opacity-100"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <div className="absolute inset-x-0 bottom-2.5 flex justify-center gap-1" aria-hidden="true">
              {imgs.slice(0, 6).map((_, k) => (
                <span key={k} className={cn('h-1.5 rounded-full bg-white transition-all', k === i ? 'w-4' : 'w-1.5 opacity-60')} />
              ))}
            </div>
          </>
        )}
      </div>
      <div className="px-1 pt-3">
        <div className="flex items-start justify-between gap-3">
          <h3 className="line-clamp-1 font-display text-[15px] font-bold text-white">{stay.title}</h3>
          <RatingBadge stay={stay} className="flex-shrink-0" />
        </div>
        <p className="mt-0.5 flex items-center gap-1 text-sm text-slate-400">
          <MapPin className="h-3.5 w-3.5 flex-shrink-0" aria-hidden="true" />
          <span className="line-clamp-1">
            {stay.locationLabel}
            {stay.distanceKm !== null && ` · ${stay.distanceKm} km away`}
          </span>
        </p>
        <p className="mt-0.5 text-sm text-slate-500">
          {stay.maxGuests} guests · {stay.bedrooms} bedroom{stay.bedrooms === 1 ? '' : 's'} · {stay.beds} bed{stay.beds === 1 ? '' : 's'}
        </p>
        <p className="mt-1.5 text-[15px] text-white">
          <span className="font-bold">{inr(stay.pricePerNight)}</span> <span className="text-slate-400">night</span>
          {nights && nights > 0 ? <span className="text-slate-500"> · {inr(stay.pricePerNight * nights)} total</span> : null}
        </p>
      </div>
    </Link>
  );
}

export function StatusPill({ status, label, className }: { status: BookingStatus; label: string; className?: string }) {
  return (
    <span className={cn('sw-pill inline-flex items-center rounded-full px-2.5 py-1 text-xs font-bold ring-1 ring-inset', STATUS_TONE[status], className)} data-status={status}>
      {label}
    </span>
  );
}

/** Compact row for trips / host requests. */
export function BookingRow({ booking }: { booking: Booking }) {
  const s = booking.stay;
  const person = booking.role === 'host' ? booking.guest : s?.host;
  return (
    <Link
      href={`/stays/booking/${booking.id}`}
      className="group flex gap-4 rounded-3xl border border-white/[0.08] bg-ink-850 p-3 transition-colors hover:border-white/20 sm:p-4"
    >
      <Photo src={s?.coverImage} alt={s?.title ?? 'Stay'} className="h-24 w-24 flex-shrink-0 rounded-2xl sm:h-28 sm:w-32" />
      <div className="min-w-0 flex-1 py-0.5">
        <div className="flex flex-wrap items-center gap-2">
          <StatusPill status={booking.status} label={booking.statusLabel} />
          {booking.role === 'host' && <span className="text-xs font-semibold text-slate-500">Guest request</span>}
        </div>
        <h3 className="mt-1.5 line-clamp-1 font-display font-bold text-white group-hover:text-brand-gold-400">{s?.title ?? 'Stay'}</h3>
        <p className="mt-0.5 flex items-center gap-1.5 text-sm text-slate-400">
          <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
          {fmtDate(booking.checkIn)} – {fmtDate(booking.checkOut, { day: 'numeric', month: 'short', year: 'numeric' })} · {booking.nights} night
          {booking.nights === 1 ? '' : 's'}
        </p>
        <div className="mt-2 flex items-center justify-between gap-3">
          <span className="flex min-w-0 items-center gap-2 text-sm text-slate-400">
            {person && <Avatar name={person.displayName} url={person.avatarUrl} className="h-6 w-6 text-[10px]" />}
            <span className="truncate">
              {person?.displayName}
              <span className="text-slate-500">
                {' '}
                · <Users className="inline h-3.5 w-3.5 align-[-2px]" aria-hidden="true" /> {booking.guests}
              </span>
            </span>
          </span>
          <span className="flex-shrink-0 font-display font-bold text-white">{inr(booking.totalAmount)}</span>
        </div>
      </div>
    </Link>
  );
}

export function Facts({ stay }: { stay: Stay }) {
  const items = [
    { Icon: Home, text: stayTypeLabel(stay.stayType) },
    { Icon: Users, text: `Up to ${stay.maxGuests} guest${stay.maxGuests === 1 ? '' : 's'}` },
    { Icon: BedDouble, text: `${stay.bedrooms} bedroom${stay.bedrooms === 1 ? '' : 's'} · ${stay.beds} bed${stay.beds === 1 ? '' : 's'} · ${stay.bathrooms} bath` },
  ];
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map(({ Icon, text }) => (
        <li key={text} className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-2 text-sm font-medium text-slate-200">
          <Icon className="h-4 w-4 text-brand-gold-400" aria-hidden="true" /> {text}
        </li>
      ))}
    </ul>
  );
}

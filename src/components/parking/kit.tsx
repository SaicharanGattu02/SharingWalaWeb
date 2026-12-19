'use client';

import React from 'react';
import Link from 'next/link';
import { CircleParking, Clock, MapPin } from 'lucide-react';
import { Photo } from '@/components/stays/kit';
import { PHASE, VEHICLES, type ParkingBooking, type Slot } from '@/lib/sw/parking';
import { inr } from '@/lib/sw/homestay';
import { cn } from '@/lib/utils';

export const ParkingIcon = ({ className }: { className?: string }) => (
  <CircleParking className={cn('h-10 w-10 text-brand-gold-400/70', className)} aria-hidden="true" />
);

export function VehicleTags({ types, className }: { types: string[]; className?: string }) {
  return (
    <span className={cn('flex flex-wrap gap-1.5', className)}>
      {VEHICLES.filter((v) => types.includes(v.value)).map((v) => (
        <span key={v.value} className="rounded-full bg-white/[0.05] px-2.5 py-1 text-xs font-semibold text-slate-300">
          <span aria-hidden="true">{v.emoji}</span> {v.label}
        </span>
      ))}
    </span>
  );
}

export function SlotCard({ slot, href }: { slot: Slot; href: string }) {
  return (
    <Link
      href={href}
      className="group block overflow-hidden rounded-3xl border border-white/[0.08] bg-ink-850 transition hover:-translate-y-0.5 hover:border-brand-gold-500/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold-500/60"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <Photo src={slot.images[0]} alt={slot.title || slot.address} className="h-full w-full transition duration-500 group-hover:scale-[1.03]" icon={<ParkingIcon />} />
        <span
          className={cn(
            'on-dark absolute left-3 top-3 rounded-full px-2.5 py-1 text-[11px] font-bold backdrop-blur',
            !slot.isAvailable ? 'bg-black/60 text-white' : slot.occupiedNow ? 'bg-amber-500/90 text-ink-950' : 'bg-emerald-500/90 text-white'
          )}
        >
          {!slot.isAvailable ? 'Paused' : slot.occupiedNow ? 'In use now' : 'Free now'}
        </span>
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="line-clamp-1 font-semibold text-white">{slot.title || 'Parking space'}</h3>
          <p className="flex-shrink-0 font-display font-extrabold text-white">
            {inr(slot.pricePerHour)}
            <span className="ml-0.5 text-xs font-semibold text-slate-500">/hr</span>
          </p>
        </div>
        <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-400">
          <MapPin className="h-3.5 w-3.5 flex-shrink-0" aria-hidden="true" />
          <span className="line-clamp-1">{slot.address}</span>
        </p>
        <div className="mt-3 flex items-center justify-between gap-2">
          <VehicleTags types={slot.vehicleTypes} />
          {slot.distanceKm != null && <span className="flex-shrink-0 text-xs font-semibold text-slate-500">{slot.distanceKm.toFixed(1)} km</span>}
        </div>
      </div>
    </Link>
  );
}

export function PhasePill({ phase, className }: { phase: ParkingBooking['phase']; className?: string }) {
  const p = PHASE[phase] ?? PHASE.pending;
  return <span className={cn('inline-flex rounded-full border px-2.5 py-1 text-xs font-bold', p.tone, className)}>{p.label}</span>;
}

export const fmtWhen = (iso: string) =>
  new Date(iso).toLocaleString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' });

export function planLabel(b: Pick<ParkingBooking, 'planType' | 'planCount' | 'durationHours'>) {
  if (b.planType === 'weekly') return `${b.planCount} week${b.planCount === 1 ? '' : 's'}`;
  if (b.planType === 'monthly') return `${b.planCount} month${b.planCount === 1 ? '' : 's'}`;
  return `${b.durationHours} hour${b.durationHours === 1 ? '' : 's'}`;
}

/** Compact booking summary; `children` renders the actions. */
export function ParkingBookingRow({ b, asOwner, children }: { b: ParkingBooking; asOwner?: boolean; children?: React.ReactNode }) {
  return (
    <div className="rounded-3xl border border-white/[0.08] bg-ink-850 p-4 sm:p-5">
      <div className="flex gap-4">
        <Photo src={b.slotImage} alt={b.slotTitle} className="h-20 w-20 flex-shrink-0 rounded-2xl sm:h-24 sm:w-24" icon={<ParkingIcon className="h-7 w-7" />} />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <PhasePill phase={b.phase} />
            <span className="font-display font-extrabold text-white">{inr(b.totalAmount)}</span>
          </div>
          <p className="mt-2 truncate font-semibold text-white">{asOwner ? b.customerName || 'Customer' : b.slotTitle}</p>
          <p className="truncate text-sm text-slate-400">{asOwner ? b.slotTitle : b.slotAddress}</p>
          <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {fmtWhen(b.bookingDate)} · {planLabel(b)} · {VEHICLES.find((v) => v.value === b.vehicleType)?.label ?? b.vehicleType}
          </p>
          {b.rejectedReason && <p className="mt-2 text-xs text-rose-300">Owner’s note: {b.rejectedReason}</p>}
        </div>
      </div>
      {children && <div className="mt-4 flex flex-wrap gap-2 border-t border-white/[0.06] pt-4">{children}</div>}
    </div>
  );
}

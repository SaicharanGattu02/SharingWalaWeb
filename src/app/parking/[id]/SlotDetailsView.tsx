'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, CheckCircle2, CircleAlert, MapPin, MessageCircle, Minus, Plus, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { EmptyState, Field, Notice, Skeleton, inputClass, useToast } from '@/components/sw/ui';
import { Photo } from '@/components/stays/kit';
import { ParkingIcon, VehicleTags } from '@/components/parking/kit';
import { useKyc } from '@/components/stays/Kyc';
import { useAuth } from '@/lib/sw/auth';
import { errorMessage } from '@/lib/sw/api';
import { chatApi } from '@/lib/sw/chat';
import { inr } from '@/lib/sw/homestay';
import { MAX_HOURLY, VEHICLES, parkingApi, quote, type Availability, type PlanType, type Slot, type VehicleType } from '@/lib/sw/parking';
import { track } from '@/lib/firebase';
import { cn } from '@/lib/utils';

/** "2026-12-20T09:00" for <input type="datetime-local">, rounded up to the next half hour. */
function nextSlotLocal() {
  const d = new Date(Date.now() + 15 * 60_000);
  d.setMinutes(d.getMinutes() < 30 ? 30 : 60, 0, 0);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export function SlotDetailsView({ id }: { id: string }) {
  const [slot, setSlot] = useState<Slot | null>(null);
  const [error, setError] = useState('');
  const [photo, setPhoto] = useState(0);

  useEffect(() => {
    parkingApi
      .slot(id)
      .then(setSlot)
      .catch((e) => setError(errorMessage(e)));
  }, [id]);

  if (error && !slot) {
    return (
      <div className="container-x max-w-3xl">
        <EmptyState icon={<MapPin className="h-7 w-7" />} title="This parking space isn’t available" body={error} action={<Button href="/parking">Find other parking</Button>} />
      </div>
    );
  }
  if (!slot) {
    return (
      <div className="container-x max-w-5xl space-y-4">
        <Skeleton className="h-10 w-48" />
        <Skeleton className="aspect-[16/9] w-full" />
      </div>
    );
  }

  return (
    <div className="container-x max-w-6xl">
      <Link href="/parking" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-400 hover:text-white">
        <ArrowLeft className="h-4 w-4" /> All parking
      </Link>

      <div className="mt-5 grid gap-8 lg:grid-cols-[1fr_380px]">
        <div className="min-w-0 space-y-8">
          {/* Photos */}
          <div>
            <div className="overflow-hidden rounded-3xl border border-white/[0.08]">
              <Photo src={slot.images[photo]} alt={slot.title} className="aspect-[16/10] w-full" icon={<ParkingIcon className="h-14 w-14" />} />
            </div>
            {slot.images.length > 1 && (
              <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto">
                {slot.images.map((src, i) => (
                  <button key={src} type="button" onClick={() => setPhoto(i)} aria-label={`Photo ${i + 1}`} className={cn('flex-shrink-0 overflow-hidden rounded-xl border-2', i === photo ? 'border-brand-gold-500' : 'border-transparent opacity-70')}>
                    <Photo src={src} alt="" className="h-16 w-24" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div>
            <h1 className="font-display text-3xl font-extrabold text-white sm:text-4xl">{slot.title || 'Parking space'}</h1>
            <p className="mt-2 flex items-start gap-2 text-slate-400">
              <MapPin className="mt-1 h-4 w-4 flex-shrink-0" aria-hidden="true" /> {slot.address}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <VehicleTags types={slot.vehicleTypes} />
              <span className="text-sm text-slate-500">Hosted by {slot.ownerName}</span>
            </div>
          </div>

          {/* Plans */}
          <section>
            <h2 className="font-display text-xl font-bold text-white">Prices</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              <PlanTile title="Hourly" price={`${inr(slot.pricePerHour)}/hr`} note="Up to 7 days" />
              {slot.allowWeekly && <PlanTile title="Weekly" price={`${inr(slot.weeklyPrice)}/wk`} note={`Save ${slot.weeklyDiscountPercent}%`} />}
              {slot.allowMonthly && <PlanTile title="Monthly" price={`${inr(slot.monthlyPrice)}/mo`} note={`Save ${slot.monthlyDiscountPercent}%`} />}
            </div>
          </section>

          {slot.description && (
            <section>
              <h2 className="font-display text-xl font-bold text-white">About this space</h2>
              <p className="mt-3 whitespace-pre-line leading-relaxed text-slate-400">{slot.description}</p>
            </section>
          )}

          <section>
            <h2 className="font-display text-xl font-bold text-white">Location</h2>
            <div className="mt-4 overflow-hidden rounded-3xl border border-white/[0.08]">
              <iframe
                title="Map of the parking space"
                loading="lazy"
                className="h-72 w-full"
                src={`https://www.openstreetmap.org/export/embed.html?bbox=${slot.longitude - 0.01},${slot.latitude - 0.006},${slot.longitude + 0.01},${slot.latitude + 0.006}&layer=mapnik&marker=${slot.latitude},${slot.longitude}`}
              />
            </div>
            <a
              href={`https://www.google.com/maps/dir/?api=1&destination=${slot.latitude},${slot.longitude}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex text-sm font-semibold text-brand-gold-400 hover:underline"
            >
              Get directions
            </a>
          </section>

          <section className="flex gap-4 rounded-3xl border border-emerald-400/20 bg-emerald-400/[0.05] p-6">
            <ShieldCheck className="h-6 w-6 flex-shrink-0 text-emerald-400" aria-hidden="true" />
            <p className="text-sm text-slate-400">
              <span className="font-semibold text-white">Pay the owner directly.</span> SharingWala never charges you online. Owners and drivers are ID-verified before booking.
            </p>
          </section>
        </div>

        <aside id="book" className="scroll-mt-24 lg:sticky lg:top-28 lg:self-start">
          <BookingPanel slot={slot} />
        </aside>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/[0.08] bg-ink-900/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur lg:hidden">
        <div className="mx-auto flex max-w-xl items-center justify-between gap-3">
          <div className="min-w-0"><p className="text-lg font-extrabold text-white">{inr(slot.pricePerHour)}<span className="text-sm font-medium text-slate-400">/hr</span></p><p className="text-xs text-slate-400">Pay the owner directly</p></div>
          <a href="#book" className="inline-flex h-11 shrink-0 items-center rounded-full bg-brand-gold-500 px-6 text-sm font-bold text-ink-950 on-dark">Book</a>
        </div>
      </div>
      <div className="h-20 lg:hidden" aria-hidden="true" />
    </div>
  );
}

function PlanTile({ title, price, note }: { title: string; price: string; note: string }) {
  return (
    <div className="rounded-2xl border border-white/[0.08] bg-ink-850 p-4">
      <p className="text-xs font-bold uppercase tracking-wider text-slate-500">{title}</p>
      <p className="mt-1 font-display text-xl font-extrabold text-white">{price}</p>
      <p className="mt-0.5 text-xs font-semibold text-emerald-300">{note}</p>
    </div>
  );
}

function BookingPanel({ slot }: { slot: Slot }) {
  const router = useRouter();
  const toast = useToast();
  const { user, requireLogin } = useAuth();
  const { run } = useKyc();
  const plans = useMemo(
    () =>
      [
        { v: 'hourly' as PlanType, label: 'Hours' },
        ...(slot.allowWeekly ? [{ v: 'weekly' as PlanType, label: 'Weeks' }] : []),
        ...(slot.allowMonthly ? [{ v: 'monthly' as PlanType, label: 'Months' }] : []),
      ],
    [slot]
  );
  const [vehicle, setVehicle] = useState<VehicleType>(slot.vehicleTypes[0] ?? 'car');
  const [plan, setPlan] = useState<PlanType>('hourly');
  const [count, setCount] = useState(2);
  const [start, setStart] = useState(nextSlotLocal);
  const [avail, setAvail] = useState<Availability | null>(null);
  const [checking, setChecking] = useState(false);
  const [busy, setBusy] = useState(false);

  const max = plan === 'hourly' ? MAX_HOURLY : plan === 'weekly' ? 12 : 3;
  const { hours, total } = quote(slot, plan, count);
  const startIso = useMemo(() => {
    const d = new Date(start);
    return Number.isNaN(d.getTime()) ? '' : d.toISOString();
  }, [start]);
  const inPast = startIso ? new Date(startIso).getTime() < Date.now() - 5 * 60_000 : true;
  const isOwn = user?.id === slot.ownerId;

  useEffect(() => setCount((c) => Math.min(c, max)), [max]);

  useEffect(() => {
    if (!startIso || inPast) return setAvail(null);
    setChecking(true);
    const t = setTimeout(() => {
      parkingApi
        .availability(slot.id, startIso, hours)
        .then(setAvail)
        .catch(() => setAvail(null))
        .finally(() => setChecking(false));
    }, 350);
    return () => clearTimeout(t);
  }, [slot.id, startIso, hours, inPast]);

  const clash = avail?.rangeAvailable === false;
  const canBook = slot.isAvailable && !isOwn && !inPast && !clash && !busy;

  const book = async () => {
    setBusy(true);
    const res = await run(
      () => parkingApi.book({ slotId: slot.id, vehicleType: vehicle, bookingDate: startIso, durationHours: hours, planType: plan, planCount: count }),
      { loginReason: 'Sign in to book this parking space', actionLabel: 'book parking' }
    );
    setBusy(false);
    if (res) {
      track('parking_booking_requested', { plan, vehicle, value: total, currency: 'INR' });
      toast('Request sent! The owner will confirm soon.');
      router.push('/parking/bookings');
    }
  };

  const message = async () => {
    if (!(await requireLogin('Sign in to message the owner'))) return;
    try {
      const conv = await chatApi.direct(slot.ownerId);
      router.push(`/messages/${encodeURIComponent(conv.id)}`);
    } catch (e) {
      toast(errorMessage(e));
    }
  };

  const unit = plan === 'hourly' ? 'hour' : plan === 'weekly' ? 'week' : 'month';

  return (
    <div className="rounded-3xl border border-white/[0.08] bg-ink-850 p-6">
      <p className="font-display text-2xl font-extrabold text-white">
        {inr(slot.pricePerHour)}
        <span className="ml-1 text-sm font-semibold text-slate-500">/ hour</span>
      </p>

      {isOwn ? (
        <Notice tone="info" className="mt-5">
          This is your parking space.{' '}
          <Link href="/parking/host" className="font-semibold underline">
            Manage it
          </Link>
        </Notice>
      ) : !slot.isAvailable ? (
        <Notice tone="warn" className="mt-5">
          The owner has paused bookings for now.
        </Notice>
      ) : (
        <div className="mt-5 space-y-4">
          {slot.vehicleTypes.length > 1 && (
            <Field label="Vehicle">
              <div className="flex flex-wrap gap-2">
                {VEHICLES.filter((v) => slot.vehicleTypes.includes(v.value)).map((v) => (
                  <button key={v.value} type="button" onClick={() => setVehicle(v.value)} aria-pressed={vehicle === v.value} className={cn('rounded-full border px-3.5 py-2 text-sm font-semibold', vehicle === v.value ? 'border-brand-gold-500/60 bg-brand-gold-500/10 text-brand-gold-400' : 'border-white/10 text-slate-300')}>
                    {v.emoji} {v.label}
                  </button>
                ))}
              </div>
            </Field>
          )}

          {plans.length > 1 && (
            <div className="grid grid-cols-3 gap-1 rounded-2xl bg-white/[0.04] p-1" role="radiogroup" aria-label="Plan">
              {plans.map((p) => (
                <button key={p.v} type="button" role="radio" aria-checked={plan === p.v} onClick={() => (setPlan(p.v), setCount(1))} className={cn('rounded-xl py-2 text-sm font-semibold transition', plan === p.v ? 'bg-ink-850 text-white shadow' : 'text-slate-400')}>
                  {p.label}
                </button>
              ))}
            </div>
          )}

          <Field label="Start" htmlFor="park-start">
            <input id="park-start" type="datetime-local" value={start} min={nextSlotLocal().slice(0, 16)} onChange={(e) => setStart(e.target.value)} className={inputClass} />
          </Field>

          <div className="flex items-center justify-between rounded-2xl border border-white/[0.08] p-3">
            <span className="text-sm font-semibold text-white">
              {count} {unit}
              {count === 1 ? '' : 's'}
            </span>
            <span className="flex items-center gap-3">
              <button type="button" aria-label={`Fewer ${unit}s`} onClick={() => setCount((c) => Math.max(1, c - 1))} disabled={count <= 1} className="grid h-9 w-9 place-items-center rounded-full border border-white/15 text-white disabled:opacity-30">
                <Minus className="h-4 w-4" />
              </button>
              <button type="button" aria-label={`More ${unit}s`} onClick={() => setCount((c) => Math.min(max, c + 1))} disabled={count >= max} className="grid h-9 w-9 place-items-center rounded-full border border-white/15 text-white disabled:opacity-30">
                <Plus className="h-4 w-4" />
              </button>
            </span>
          </div>

          <div className="min-h-[24px] text-sm" aria-live="polite">
            {inPast ? (
              <span className="flex items-center gap-1.5 text-amber-300">
                <CircleAlert className="h-4 w-4" /> Pick a start time in the future.
              </span>
            ) : checking ? (
              <span className="text-slate-500">Checking availability…</span>
            ) : clash ? (
              <span className="flex items-center gap-1.5 text-rose-300">
                <CircleAlert className="h-4 w-4" /> Booked
                {avail?.conflict ? ` until ${new Date(avail.conflict.endIso).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' })}` : ''}. Try another time.
              </span>
            ) : avail?.rangeAvailable ? (
              <span className="flex items-center gap-1.5 text-emerald-300">
                <CheckCircle2 className="h-4 w-4" /> Available for your time
              </span>
            ) : null}
          </div>

          <div className="flex items-center justify-between border-t border-white/[0.06] pt-4">
            <span className="text-slate-400">Total to pay the owner</span>
            <span className="font-display text-xl font-extrabold text-white">{inr(total)}</span>
          </div>

          <Button size="lg" className="w-full" disabled={!canBook} isLoading={busy} onClick={book}>
            Request to book
          </Button>
          <p className="text-center text-xs text-slate-500">The owner confirms your request. Nothing is charged online.</p>
        </div>
      )}

      {!isOwn && (
        <Button variant="ghost" className="mt-3 w-full" leftIcon={<MessageCircle className="h-4 w-4" />} onClick={message}>
          Message the owner
        </Button>
      )}
    </div>
  );
}

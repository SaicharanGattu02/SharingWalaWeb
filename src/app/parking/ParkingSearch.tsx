'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { BadgeCheck, CircleParking, HandCoins, LocateFixed, Plus, Search, Timer } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { EmptyState, Skeleton, useToast } from '@/components/sw/ui';
import { PlaceInput } from '@/components/sw/PlaceInput';
import { SlotCard } from '@/components/parking/kit';
import { errorMessage } from '@/lib/sw/api';
import { VEHICLES, parkingApi, type Slot, type VehicleType } from '@/lib/sw/parking';
import { cn } from '@/lib/utils';

const num = (v: string | null) => (v !== null && v !== '' && Number.isFinite(Number(v)) ? Number(v) : undefined);

export function ParkingSearch() {
  const sp = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const toast = useToast();
  const q = useMemo(
    () => ({
      text: sp.get('q') || '',
      lat: num(sp.get('lat')),
      lng: num(sp.get('lng')),
      vehicle: (sp.get('vehicle') as VehicleType) || undefined,
    }),
    [sp]
  );
  const [text, setText] = useState(q.text);
  const [point, setPoint] = useState<{ lat?: number; lng?: number }>({ lat: q.lat, lng: q.lng });
  const [slots, setSlots] = useState<Slot[] | null>(null);
  const [error, setError] = useState('');
  const [locating, setLocating] = useState(false);

  const go = (next: { text?: string; lat?: number; lng?: number; vehicle?: VehicleType }) => {
    const p = new URLSearchParams();
    if (next.lat != null && next.lng != null) {
      p.set('lat', String(next.lat));
      p.set('lng', String(next.lng));
      if (next.text) p.set('q', next.text);
    } else if (next.text) p.set('q', next.text);
    if (next.vehicle) p.set('vehicle', next.vehicle);
    router.replace(`${pathname}?${p.toString()}`, { scroll: false });
  };

  useEffect(() => {
    let alive = true;
    setSlots(null);
    setError('');
    // With coordinates the backend sorts by distance; the place name is only a label then.
    parkingApi
      .slots({ lat: q.lat, lng: q.lng, query: q.lat != null ? undefined : q.text || undefined, vehicleType: q.vehicle })
      .then((s) => alive && setSlots(q.lat != null ? s.filter((x) => x.distanceKm == null || x.distanceKm <= 15) : s))
      .catch((e) => alive && (setError(errorMessage(e)), setSlots([])));
    return () => {
      alive = false;
    };
  }, [q]);

  const nearMe = () => {
    if (!navigator.geolocation) return toast('Location isn’t available in this browser.');
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (p) => {
        setLocating(false);
        setText('Near me');
        go({ text: 'Near me', lat: p.coords.latitude, lng: p.coords.longitude, vehicle: q.vehicle });
      },
      () => {
        setLocating(false);
        toast('Allow location access to find parking near you.');
      },
      { enableHighAccuracy: false, timeout: 10_000, maximumAge: 300_000 }
    );
  };

  const chip = (on: boolean) =>
    cn(
      'inline-flex min-h-[40px] flex-shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-colors',
      on ? 'border-brand-gold-500/60 bg-brand-gold-500/10 text-brand-gold-400' : 'border-white/10 text-slate-300 hover:border-white/25'
    );

  return (
    <>
      <section className="relative">
        <div className="aurora" aria-hidden="true" />
        <div className="container-x relative">
          <div className="max-w-3xl">
            <span className="eyebrow">Parking</span>
            <h1 className="mt-4 font-display text-4xl font-extrabold leading-[1.05] text-white sm:text-5xl lg:text-6xl">
              Park close, <span className="text-gradient-gold">stress less.</span>
            </h1>
            <p className="mt-4 max-w-xl text-base text-slate-400 sm:text-lg">
              Private parking spaces from verified neighbours, by the hour, week or month. Request a slot and pay the owner directly.
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              go({ text: text.trim(), lat: point.lat, lng: point.lng, vehicle: q.vehicle });
            }}
            className="relative z-20 mt-8 grid gap-1 rounded-3xl border border-white/10 bg-ink-850 p-2 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.6)] md:grid-cols-[1fr_auto_auto] md:items-center"
          >
            <PlaceInput
              label="Where do you need parking?"
              value={text}
              placeholder="Area, landmark or office"
              onChange={(t) => {
                setText(t);
                setPoint({});
              }}
              onPick={(p) => setPoint({ lat: p.latitude, lng: p.longitude })}
            />
            <button type="button" onClick={nearMe} disabled={locating} className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl px-4 text-sm font-semibold text-slate-300 hover:bg-white/[0.04] hover:text-white">
              <LocateFixed className={cn('h-4 w-4', locating && 'animate-pulse')} aria-hidden="true" /> {locating ? 'Locating…' : 'Near me'}
            </button>
            <Button type="submit" size="lg" className="h-14 md:w-auto" leftIcon={<Search className="h-5 w-5" />}>
              Search
            </Button>
          </form>

          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-400">
            <li className="flex items-center gap-2">
              <BadgeCheck className="h-4 w-4 text-emerald-400" aria-hidden="true" /> ID-verified owners
            </li>
            <li className="flex items-center gap-2">
              <Timer className="h-4 w-4 text-emerald-400" aria-hidden="true" /> Hourly, weekly &amp; monthly plans
            </li>
            <li className="flex items-center gap-2">
              <HandCoins className="h-4 w-4 text-emerald-400" aria-hidden="true" /> No booking fees
            </li>
          </ul>
        </div>
      </section>

      <section className="container-x mt-12">
        <div className="no-scrollbar -mx-5 flex items-center gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:px-0">
          <button type="button" onClick={() => go({ ...q, vehicle: undefined })} className={chip(!q.vehicle)} aria-pressed={!q.vehicle}>
            All vehicles
          </button>
          {VEHICLES.map((v) => (
            <button key={v.value} type="button" onClick={() => go({ ...q, vehicle: v.value })} className={chip(q.vehicle === v.value)} aria-pressed={q.vehicle === v.value}>
              <span aria-hidden="true">{v.emoji}</span> {v.label}
            </button>
          ))}
        </div>

        <div className="mt-8">
          {slots === null ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <Skeleton key={i} className="h-72" />
              ))}
            </div>
          ) : slots.length === 0 ? (
            <EmptyState
              icon={<CircleParking className="h-7 w-7" />}
              title={error ? 'Couldn’t load parking' : 'No parking spaces here yet'}
              body={error || 'Try a nearby area. Have an empty spot? List it and earn from it.'}
              action={
                <Button href="/parking/host/new" variant="secondary" leftIcon={<Plus className="h-4 w-4" />}>
                  List your parking
                </Button>
              }
            />
          ) : (
            <>
              <p className="mb-4 text-sm text-slate-500">
                {slots.length} space{slots.length === 1 ? '' : 's'}
                {q.lat != null ? ' within 15 km' : ''}
              </p>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {slots.map((s) => (
                  <SlotCard key={s.id} slot={s} href={`/parking/${encodeURIComponent(s.id)}`} />
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      <section className="container-x mt-16">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-brand-gold-500/25 bg-gradient-to-br from-brand-gold-500/[0.08] to-transparent p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <h2 className="font-display text-2xl font-extrabold text-white">Got an empty parking spot?</h2>
            <p className="mt-2 max-w-xl text-slate-400">List it in two minutes. You choose the price and approve every request.</p>
          </div>
          <Button href="/parking/host" leftIcon={<Plus className="h-4 w-4" />}>
            List your parking
          </Button>
        </div>
      </section>
    </>
  );
}

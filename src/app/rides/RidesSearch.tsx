'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { ArrowDownUp, BadgeCheck, Bike, Car, Flag, HandCoins, Search, ShieldCheck, Smartphone } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { EmptyState, Skeleton } from '@/components/sw/ui';
import { PlaceInput } from '@/components/sw/PlaceInput';
import { RideCard } from '@/components/rides/kit';
import { errorMessage } from '@/lib/sw/api';
import { ridesApi, type Ride, type RideSearch } from '@/lib/sw/rides';
import { todayIst, addDays, fmtDate } from '@/lib/sw/homestay';
import { cn } from '@/lib/utils';

const num = (v: string | null) => (v !== null && v !== '' && Number.isFinite(Number(v)) ? Number(v) : undefined);

/** Reads the search from the URL so results are linkable and the back button works. */
function fromParams(sp: URLSearchParams): RideSearch {
  return {
    origin: sp.get('from') || undefined,
    destination: sp.get('to') || undefined,
    originLat: num(sp.get('fromLat')),
    originLng: num(sp.get('fromLng')),
    destLat: num(sp.get('toLat')),
    destLng: num(sp.get('toLng')),
    date: sp.get('date') || undefined,
    mode: (sp.get('mode') as RideSearch['mode']) || 'all',
    womenOnly: sp.get('women') === '1',
  };
}

function toParams(q: RideSearch) {
  const p = new URLSearchParams();
  const set = (k: string, v: unknown) => v !== undefined && v !== '' && v !== false && v !== 'all' && p.set(k, String(v));
  set('from', q.origin);
  set('fromLat', q.originLat);
  set('fromLng', q.originLng);
  set('to', q.destination);
  set('toLat', q.destLat);
  set('toLng', q.destLng);
  set('date', q.date);
  set('mode', q.mode);
  if (q.womenOnly) p.set('women', '1');
  return p.toString();
}

export function RidesSearch() {
  const sp = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const q = useMemo(() => fromParams(new URLSearchParams(sp.toString())), [sp]);

  const [from, setFrom] = useState({ text: q.origin ?? '', lat: q.originLat, lng: q.originLng });
  const [to, setTo] = useState({ text: q.destination ?? '', lat: q.destLat, lng: q.destLng });
  const [rides, setRides] = useState<Ride[] | null>(null);
  const [error, setError] = useState('');

  const today = todayIst();
  const dates = [
    { value: '', label: 'Any day' },
    { value: 'today', label: 'Today' },
    { value: 'tomorrow', label: 'Tomorrow' },
    ...[2, 3, 4, 5].map((d) => {
      const day = addDays(today, d);
      return { value: day, label: fmtDate(day, { weekday: 'short', day: 'numeric', month: 'short' }) };
    }),
  ];

  const go = (next: RideSearch) => router.replace(`${pathname}?${toParams(next)}`, { scroll: false });

  useEffect(() => {
    let alive = true;
    setRides(null);
    setError('');
    ridesApi
      .search(q)
      .then((r) => alive && setRides(r.filter((x) => !x.isExpired)))
      .catch((e) => alive && (setError(errorMessage(e)), setRides([])));
    return () => {
      alive = false;
    };
  }, [q]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    go({
      ...q,
      origin: from.text.trim() || undefined,
      originLat: from.text.trim() ? from.lat : undefined,
      originLng: from.text.trim() ? from.lng : undefined,
      destination: to.text.trim() || undefined,
      destLat: to.text.trim() ? to.lat : undefined,
      destLng: to.text.trim() ? to.lng : undefined,
    });
  };

  const swap = () => {
    setFrom(to);
    setTo(from);
  };

  const chip = (on: boolean) =>
    cn(
      'inline-flex min-h-[40px] flex-shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-colors',
      on ? 'border-brand-gold-500/60 bg-brand-gold-500/10 text-brand-gold-400' : 'border-white/10 text-slate-300 hover:border-white/25'
    );

  return (
    <>
      {/* Hero + search */}
      <section className="relative">
        <div className="aurora" aria-hidden="true" />
        <div className="container-x relative">
          <div className="max-w-3xl">
            <span className="eyebrow">Carpool &amp; bikepool</span>
            <h1 className="mt-4 font-display text-4xl font-extrabold leading-[1.05] text-white sm:text-5xl lg:text-6xl">
              Going the same way? <span className="text-gradient-gold">Ride together.</span>
            </h1>
            <p className="mt-4 max-w-xl text-base text-slate-400 sm:text-lg">
              Find a seat with verified commuters on your route. Request a seat, the driver confirms, and you only share the fuel cost.
            </p>
          </div>

          <form
            onSubmit={submit}
            className="relative z-20 mt-8 grid gap-1 rounded-3xl border border-white/10 bg-ink-850 p-2 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.6)] md:grid-cols-[1fr_auto_1fr_auto] md:items-center"
          >
            <PlaceInput
              label="From"
              value={from.text}
              placeholder="Pickup area, e.g. Ameerpet"
              onChange={(text) => setFrom({ text, lat: undefined, lng: undefined })}
              onPick={(p) => setFrom({ text: p.name, lat: p.latitude, lng: p.longitude })}
            />
            <button
              type="button"
              onClick={swap}
              aria-label="Swap pickup and drop"
              className="mx-auto grid h-9 w-9 place-items-center rounded-full border border-white/10 text-slate-400 transition hover:border-brand-gold-500/50 hover:text-brand-gold-400 md:rotate-90"
            >
              <ArrowDownUp className="h-4 w-4" />
            </button>
            <PlaceInput
              label="To"
              value={to.text}
              placeholder="Drop area, e.g. Hitech City"
              icon={<Flag className="h-5 w-5 flex-shrink-0 text-emerald-400" aria-hidden="true" />}
              onChange={(text) => setTo({ text, lat: undefined, lng: undefined })}
              onPick={(p) => setTo({ text: p.name, lat: p.latitude, lng: p.longitude })}
            />
            <Button type="submit" size="lg" className="h-14 md:w-auto" leftIcon={<Search className="h-5 w-5" />}>
              Find rides
            </Button>
          </form>

          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-400">
            <li className="flex items-center gap-2">
              <BadgeCheck className="h-4 w-4 text-emerald-400" aria-hidden="true" /> Drivers verified by our team
            </li>
            <li className="flex items-center gap-2">
              <HandCoins className="h-4 w-4 text-emerald-400" aria-hidden="true" /> Share fuel cost only, no surge
            </li>
            <li className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-emerald-400" aria-hidden="true" /> SOS &amp; live tracking in the app
            </li>
          </ul>
        </div>
      </section>

      {/* Filters + results */}
      <section className="container-x mt-12">
        <div className="no-scrollbar -mx-5 flex items-center gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:px-0">
          {(
            [
              { v: 'all', label: 'All rides', Icon: null },
              { v: 'carpool', label: 'Car', Icon: Car },
              { v: 'bikepool', label: 'Bike', Icon: Bike },
            ] as const
          ).map(({ v, label, Icon }) => (
            <button key={v} type="button" onClick={() => go({ ...q, mode: v })} className={chip((q.mode ?? 'all') === v)} aria-pressed={(q.mode ?? 'all') === v}>
              {Icon && <Icon className="h-4 w-4" aria-hidden="true" />} {label}
            </button>
          ))}
          <span className="mx-1 h-6 w-px flex-shrink-0 bg-white/10" aria-hidden="true" />
          <button type="button" onClick={() => go({ ...q, womenOnly: !q.womenOnly })} className={chip(Boolean(q.womenOnly))} aria-pressed={Boolean(q.womenOnly)}>
            Women only
          </button>
        </div>
        <div className="no-scrollbar -mx-5 mt-3 flex items-center gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:px-0" role="group" aria-label="Date">
          {dates.map((d) => (
            <button key={d.value || 'any'} type="button" onClick={() => go({ ...q, date: d.value || undefined })} className={chip((q.date ?? '') === d.value)} aria-pressed={(q.date ?? '') === d.value}>
              {d.label}
            </button>
          ))}
        </div>

        <div className="mt-8">
          {rides === null ? (
            <div className="grid gap-4 md:grid-cols-2">
              {Array.from({ length: 4 }).map((_, i) => (
                <Skeleton key={i} className="h-52" />
              ))}
            </div>
          ) : rides.length === 0 ? (
            <EmptyState
              icon={<Car className="h-7 w-7" />}
              title={error ? 'Couldn’t load rides' : 'No rides on this route yet'}
              body={error || 'Try another day, a nearby area, or check back soon. New rides are posted every morning.'}
              action={
                <Button href="/download" variant="secondary" leftIcon={<Smartphone className="h-4 w-4" />}>
                  Offer a ride in the app
                </Button>
              }
            />
          ) : (
            <>
              <p className="mb-4 text-sm text-slate-500">
                {rides.length} ride{rides.length === 1 ? '' : 's'} found
              </p>
              <div className="grid gap-4 md:grid-cols-2">
                {rides.map((r) => (
                  <RideCard key={r.id} ride={r} href={`/rides/${encodeURIComponent(r.id)}`} />
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      {/* Driver CTA */}
      <section className="container-x mt-16">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-brand-gold-500/25 bg-gradient-to-br from-brand-gold-500/[0.08] to-transparent p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <h2 className="font-display text-2xl font-extrabold text-white">Driving anyway? Offer your empty seats.</h2>
            <p className="mt-2 max-w-xl text-slate-400">
              Get verified once in the app, post your daily route, and co-riders split the fuel with you.
            </p>
          </div>
          <Button href="/download" leftIcon={<Smartphone className="h-4 w-4" />}>
            Get the app
          </Button>
        </div>
      </section>
    </>
  );
}

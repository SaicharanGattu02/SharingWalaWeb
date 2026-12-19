'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BadgeCheck,
  CalendarDays,
  HandCoins,
  Home,
  LocateFixed,
  Minus,
  Plus,
  Search,
  SlidersHorizontal,
  Users,
  X,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { EmptyState, Modal, Skeleton } from '@/components/sw/ui';
import { StayCard } from '@/components/stays/kit';
import { RangeCalendar } from '@/components/stays/RangeCalendar';
import { errorMessage } from '@/lib/sw/api';
import {
  STAY_TYPES,
  fmtDate,
  homestayApi,
  nightsBetween,
  type SearchQuery,
  type Stay,
  type StayType,
} from '@/lib/sw/homestay';
import { cn } from '@/lib/utils';

const SORTS: { value: NonNullable<SearchQuery['sort']>; label: string }[] = [
  { value: 'recommended', label: 'Recommended' },
  { value: 'rating', label: 'Top rated' },
  { value: 'price_low', label: 'Price: low to high' },
  { value: 'price_high', label: 'Price: high to low' },
  { value: 'distance', label: 'Nearest' },
];
const PRICES = [1000, 2000, 3500, 5000];
const PAGE = 12;

function readQuery(sp: URLSearchParams): SearchQuery {
  const n = (k: string) => (sp.get(k) ? Number(sp.get(k)) : undefined);
  return {
    query: sp.get('q') ?? '',
    checkIn: sp.get('checkIn') ?? undefined,
    checkOut: sp.get('checkOut') ?? undefined,
    guests: n('guests'),
    stayType: (sp.get('type') as StayType) || '',
    maxPrice: n('maxPrice'),
    sort: (sp.get('sort') as SearchQuery['sort']) || 'recommended',
    lat: n('lat'),
    lng: n('lng'),
  };
}

export function StaysSearch() {
  const sp = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const q = useMemo(() => readQuery(new URLSearchParams(sp.toString())), [sp]);

  const [text, setText] = useState(q.query ?? '');
  const [dates, setDates] = useState<{ a: string | null; b: string | null }>({ a: q.checkIn ?? null, b: q.checkOut ?? null });
  const [guests, setGuests] = useState(q.guests ?? 1);
  const [panel, setPanel] = useState<null | 'dates' | 'guests' | 'filters'>(null);
  const [stays, setStays] = useState<Stay[] | null>(null);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [total, setTotal] = useState(0);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [locating, setLocating] = useState(false);
  const abort = useRef<AbortController | null>(null);

  const push = useCallback(
    (patch: Record<string, string | number | undefined | null>) => {
      const next = new URLSearchParams(sp.toString());
      Object.entries(patch).forEach(([k, v]) => (v === undefined || v === null || v === '' ? next.delete(k) : next.set(k, String(v))));
      router.replace(`${pathname}${next.toString() ? `?${next}` : ''}`, { scroll: false });
    },
    [sp, router, pathname]
  );

  // Fetch whenever the URL changes.
  useEffect(() => {
    abort.current?.abort();
    const ctrl = new AbortController();
    abort.current = ctrl;
    setStays(null);
    setError(null);
    setPage(1);
    homestayApi
      .search({ ...q, stayType: q.stayType || undefined, page: 1, limit: PAGE }, ctrl.signal)
      .then((r) => {
        setStays(r.data ?? []);
        setHasMore(Boolean(r.meta?.pagination?.hasMore));
        setTotal(r.meta?.pagination?.total ?? r.data?.length ?? 0);
      })
      .catch((e) => {
        if (e?.name !== 'AbortError') {
          setError(errorMessage(e));
          setStays([]);
        }
      });
    return () => ctrl.abort();
  }, [q]);

  async function loadMore() {
    setLoadingMore(true);
    try {
      const r = await homestayApi.search({ ...q, stayType: q.stayType || undefined, page: page + 1, limit: PAGE });
      setStays((s) => [...(s ?? []), ...(r.data ?? [])]);
      setHasMore(Boolean(r.meta?.pagination?.hasMore));
      setPage((p) => p + 1);
    } catch (e) {
      setError(errorMessage(e));
    } finally {
      setLoadingMore(false);
    }
  }

  function submit(e?: React.FormEvent) {
    e?.preventDefault();
    setPanel(null);
    push({
      q: text.trim() || undefined,
      checkIn: dates.a && dates.b ? dates.a : undefined,
      checkOut: dates.a && dates.b ? dates.b : undefined,
      guests: guests > 1 ? guests : undefined,
    });
  }

  function nearMe() {
    if (!navigator.geolocation) return;
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocating(false);
        push({ lat: pos.coords.latitude.toFixed(4), lng: pos.coords.longitude.toFixed(4), sort: 'distance', q: undefined });
        setText('');
      },
      () => setLocating(false),
      { timeout: 10_000, maximumAge: 300_000 }
    );
  }

  const nights = q.checkIn && q.checkOut ? nightsBetween(q.checkIn, q.checkOut) : 0;
  const datesLabel = dates.a && dates.b ? `${fmtDate(dates.a)} – ${fmtDate(dates.b)}` : 'Add dates';
  const activeFilters = [q.stayType, q.maxPrice, q.sort && q.sort !== 'recommended' ? q.sort : null, q.lat].filter(Boolean).length;
  const linkQuery = q.checkIn && q.checkOut ? `?checkIn=${q.checkIn}&checkOut=${q.checkOut}&guests=${q.guests ?? 1}` : '';

  return (
    <>
      {/* ------------------------------ Hero + search ------------------------------ */}
      <section className="relative">
        <div className="aurora" aria-hidden="true" />
        <div className="container-x relative">
          <div className="max-w-3xl">
            <span className="eyebrow">HomelyStay</span>
            <h1 className="mt-4 font-display text-4xl font-extrabold leading-[1.05] text-white sm:text-5xl lg:text-6xl">
              Stay like a local, <span className="text-gradient-gold">feel at home.</span>
            </h1>
            <p className="mt-4 max-w-xl text-base text-slate-400 sm:text-lg">
              Homestays run by ID-verified hosts. Send a request, the host confirms, and you pay them directly at check-in.
            </p>
          </div>

          <form
            onSubmit={submit}
            className="relative z-20 mt-8 grid gap-2 rounded-3xl border border-white/10 bg-ink-850 p-2 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.6)] md:grid-cols-[1.4fr_1fr_0.8fr_auto] md:rounded-full"
          >
            <label className="flex min-h-[56px] items-center gap-3 rounded-2xl px-4 transition-colors focus-within:bg-white/[0.04] md:rounded-full">
              <Search className="h-5 w-5 flex-shrink-0 text-brand-gold-400" aria-hidden="true" />
              <span className="min-w-0 flex-1">
                <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-500">Where</span>
                <input
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder="City, area or stay name"
                  className="w-full bg-transparent text-[15px] font-medium text-white placeholder:text-slate-500 focus:outline-none"
                />
              </span>
            </label>
            <button
              type="button"
              onClick={() => setPanel('dates')}
              className="flex min-h-[56px] items-center gap-3 rounded-2xl px-4 text-left transition-colors hover:bg-white/[0.04] md:rounded-full md:border-l md:border-white/[0.08]"
            >
              <CalendarDays className="h-5 w-5 flex-shrink-0 text-brand-gold-400" aria-hidden="true" />
              <span>
                <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-500">When</span>
                <span className={cn('text-[15px] font-medium', dates.a && dates.b ? 'text-white' : 'text-slate-500')}>{datesLabel}</span>
              </span>
            </button>
            <button
              type="button"
              onClick={() => setPanel('guests')}
              className="flex min-h-[56px] items-center gap-3 rounded-2xl px-4 text-left transition-colors hover:bg-white/[0.04] md:rounded-full md:border-l md:border-white/[0.08]"
            >
              <Users className="h-5 w-5 flex-shrink-0 text-brand-gold-400" aria-hidden="true" />
              <span>
                <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-500">Guests</span>
                <span className="text-[15px] font-medium text-white">
                  {guests} guest{guests === 1 ? '' : 's'}
                </span>
              </span>
            </button>
            <Button type="submit" size="lg" className="h-14 md:w-auto" leftIcon={<Search className="h-5 w-5" />}>
              Search
            </Button>
          </form>

          {/* Trust strip */}
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-400">
            <li className="flex items-center gap-2">
              <BadgeCheck className="h-4 w-4 text-emerald-400" aria-hidden="true" /> ID-verified hosts &amp; guests
            </li>
            <li className="flex items-center gap-2">
              <HandCoins className="h-4 w-4 text-emerald-400" aria-hidden="true" /> Pay the host at check-in
            </li>
            <li className="flex items-center gap-2">
              <Home className="h-4 w-4 text-emerald-400" aria-hidden="true" /> No booking fees
            </li>
          </ul>
        </div>
      </section>

      {/* ------------------------------ Filters + results ------------------------------ */}
      <section className="container-x mt-12">
        <div className="no-scrollbar -mx-5 flex items-center gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:px-0">
          <button
            type="button"
            onClick={nearMe}
            disabled={locating}
            className={cn(
              'inline-flex min-h-[40px] flex-shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-colors',
              q.lat ? 'border-brand-gold-500/60 bg-brand-gold-500/10 text-brand-gold-400' : 'border-white/10 text-slate-300 hover:border-white/25'
            )}
          >
            <LocateFixed className={cn('h-4 w-4', locating && 'animate-pulse')} aria-hidden="true" />
            {locating ? 'Locating…' : 'Near me'}
          </button>
          {STAY_TYPES.map((t) => {
            const on = q.stayType === t.value;
            return (
              <button
                key={t.value}
                type="button"
                aria-pressed={on}
                onClick={() => push({ type: on ? undefined : t.value })}
                className={cn(
                  'min-h-[40px] flex-shrink-0 rounded-full border px-4 text-sm font-semibold transition-colors',
                  on ? 'border-brand-gold-500/60 bg-brand-gold-500/10 text-brand-gold-400' : 'border-white/10 text-slate-300 hover:border-white/25'
                )}
              >
                {t.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => setPanel('filters')}
            className="ml-auto inline-flex min-h-[40px] flex-shrink-0 items-center gap-2 rounded-full border border-white/10 px-4 text-sm font-semibold text-slate-300 hover:border-white/25"
          >
            <SlidersHorizontal className="h-4 w-4" aria-hidden="true" /> Filters
            {activeFilters > 0 && (
              <span className="grid h-5 min-w-5 place-items-center rounded-full bg-brand-gold-500 px-1 text-[11px] font-bold text-ink-950">{activeFilters}</span>
            )}
          </button>
        </div>

        <div className="mt-6 flex items-baseline justify-between gap-4">
          <h2 className="font-display text-lg font-bold text-white">
            {stays === null
              ? 'Finding stays…'
              : total === 0
                ? 'No stays found'
                : `${total} stay${total === 1 ? '' : 's'}${q.query ? ` for “${q.query}”` : q.lat ? ' near you' : ''}`}
          </h2>
          {nights > 0 && <p className="text-sm text-slate-500">Prices for {nights} night{nights === 1 ? '' : 's'}</p>}
        </div>

        {error && <p className="mt-4 text-sm text-rose-400">{error}</p>}

        <div className="mt-5 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {stays === null
            ? Array.from({ length: 8 }, (_, i) => (
                <div key={i}>
                  <Skeleton className="aspect-[4/3] rounded-3xl" />
                  <Skeleton className="mt-3 h-4 w-3/4" />
                  <Skeleton className="mt-2 h-3.5 w-1/2" />
                </div>
              ))
            : stays.map((s) => <StayCard key={s.id} stay={s} href={`/stays/${s.id}${linkQuery}`} nights={nights} />)}
        </div>

        {stays !== null && stays.length === 0 && !error && (
          <EmptyState
            icon={<Home className="h-7 w-7" />}
            title="No homestays match yet"
            body="Try another area, clear a filter, or pick different dates. New hosts join every week."
            action={
              <Button variant="secondary" onClick={() => router.replace(pathname)}>
                Clear search
              </Button>
            }
          />
        )}

        {hasMore && (
          <div className="mt-12 flex justify-center">
            <Button variant="secondary" onClick={loadMore} isLoading={loadingMore}>
              Show more stays
            </Button>
          </div>
        )}
      </section>

      {/* ------------------------------ Host CTA ------------------------------ */}
      <section className="container-x mt-24">
        <div className="on-dark relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#14685f] via-[#0f4c47] to-[#0b2026] p-8 sm:p-12">
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-gold-500/25 blur-3xl" aria-hidden="true" />
          <div className="relative grid items-center gap-8 md:grid-cols-[1.4fr_1fr]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#ffd27a]">Become a host</p>
              <h2 className="mt-3 font-display text-3xl font-extrabold text-white sm:text-4xl">Have a spare room? Earn from it.</h2>
              <p className="mt-3 max-w-lg text-white/75">
                List free in a few minutes. You choose who stays and when, and guests pay you directly. No commission.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 md:justify-end">
              <Button href="/stays/host/new" size="lg" leftIcon={<Plus className="h-5 w-5" />}>
                List your home
              </Button>
              <Button href="/stays/host" size="lg" variant="light">
                Hosting dashboard
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------ Panels ------------------------------ */}
      <Modal
        open={panel === 'dates'}
        onClose={() => setPanel(null)}
        title="When are you staying?"
        description="Check-in and check-out dates"
        size="lg"
        footer={
          <div className="flex items-center justify-between gap-3">
            <button type="button" onClick={() => setDates({ a: null, b: null })} className="text-sm font-semibold text-slate-400 underline-offset-4 hover:text-white hover:underline">
              Clear dates
            </button>
            <Button onClick={() => submit()} disabled={Boolean(dates.a) && !dates.b}>
              Apply
            </Button>
          </div>
        }
      >
        <RangeCalendar checkIn={dates.a} checkOut={dates.b} onChange={(a, b) => setDates({ a, b })} />
      </Modal>

      <Modal
        open={panel === 'guests'}
        onClose={() => setPanel(null)}
        title="Who’s coming?"
        size="sm"
        footer={
          <Button className="w-full" onClick={() => submit()}>
            Apply
          </Button>
        }
      >
        <Stepper label="Guests" hint="Including children" value={guests} min={1} max={20} onChange={setGuests} />
      </Modal>

      <Modal
        open={panel === 'filters'}
        onClose={() => setPanel(null)}
        title="Filters"
        size="md"
        footer={
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => {
                push({ type: undefined, maxPrice: undefined, sort: undefined, lat: undefined, lng: undefined });
                setPanel(null);
              }}
              className="text-sm font-semibold text-slate-400 hover:text-white"
            >
              Reset all
            </button>
            <Button onClick={() => setPanel(null)}>Show stays</Button>
          </div>
        }
      >
        <div className="space-y-7">
          <FilterGroup title="Sort by">
            {SORTS.filter((s) => s.value !== 'distance' || q.lat).map((s) => (
              <Chip key={s.value} on={(q.sort ?? 'recommended') === s.value} onClick={() => push({ sort: s.value === 'recommended' ? undefined : s.value })}>
                {s.label}
              </Chip>
            ))}
          </FilterGroup>
          <FilterGroup title="Type of place">
            <Chip on={!q.stayType} onClick={() => push({ type: undefined })}>
              Any
            </Chip>
            {STAY_TYPES.map((t) => (
              <Chip key={t.value} on={q.stayType === t.value} onClick={() => push({ type: t.value })}>
                {t.label}
              </Chip>
            ))}
          </FilterGroup>
          <FilterGroup title="Max price per night">
            <Chip on={!q.maxPrice} onClick={() => push({ maxPrice: undefined })}>
              Any
            </Chip>
            {PRICES.map((p) => (
              <Chip key={p} on={q.maxPrice === p} onClick={() => push({ maxPrice: p })}>
                Up to ₹{p.toLocaleString('en-IN')}
              </Chip>
            ))}
          </FilterGroup>
          {q.lat && (
            <button
              type="button"
              onClick={() => push({ lat: undefined, lng: undefined, sort: undefined })}
              className="inline-flex items-center gap-2 text-sm font-semibold text-slate-400 hover:text-white"
            >
              <X className="h-4 w-4" /> Stop searching near my location
            </button>
          )}
        </div>
      </Modal>
    </>
  );
}

function FilterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset>
      <legend className="mb-3 text-sm font-bold text-white">{title}</legend>
      <div className="flex flex-wrap gap-2">{children}</div>
    </fieldset>
  );
}

function Chip({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={cn(
        'min-h-[40px] rounded-full border px-4 text-sm font-semibold transition-colors',
        on ? 'border-brand-gold-500 bg-brand-gold-500 text-ink-950' : 'border-white/10 text-slate-300 hover:border-white/25'
      )}
    >
      {children}
    </button>
  );
}

export function Stepper({
  label,
  hint,
  value,
  min,
  max,
  onChange,
}: {
  label: string;
  hint?: string;
  value: number;
  min: number;
  max: number;
  onChange: (n: number) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-2">
      <div>
        <p className="font-semibold text-white">{label}</p>
        {hint && <p className="text-sm text-slate-500">{hint}</p>}
      </div>
      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-label={`Fewer ${label.toLowerCase()}`}
          disabled={value <= min}
          onClick={() => onChange(value - 1)}
          className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-slate-200 transition-colors hover:border-white/40 disabled:opacity-30"
        >
          <Minus className="h-4 w-4" />
        </button>
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={value}
            initial={{ y: 8, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -8, opacity: 0 }}
            className="w-6 text-center font-display text-lg font-bold text-white"
            aria-live="polite"
          >
            {value}
          </motion.span>
        </AnimatePresence>
        <button
          type="button"
          aria-label={`More ${label.toLowerCase()}`}
          disabled={value >= max}
          onClick={() => onChange(value + 1)}
          className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-slate-200 transition-colors hover:border-white/40 disabled:opacity-30"
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

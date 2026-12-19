'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { LocateOrigin } from '@/components/trip/LocateOrigin';
import {Globe} from '@/components/trip/Globe';
import {BudgetEditor,DayEditor,useBudget} from '@/components/trip/BudgetEditor';
import {dayLabel} from '@/lib/budget';
import dynamic from 'next/dynamic';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import {
  AlertCircle,
  ArrowRight,
  Ban,
  CalendarDays,
  CloudSun,
  Droplets,
  Lightbulb,
  MapPin,
  Minus,
  Plus,
  RefreshCw,
  Route as RouteIcon,
  Search,
  SearchX,
  Smartphone,
  Star,
  UsersRound,
  UtensilsCrossed,
  Wind,
  X,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { BudgetBar } from '@/components/trip/BudgetBar';
import {
  DEFAULT_QUERY,
  SORTS,
  STAY_TIERS,
  parseQuery,
  splitEmoji,
  toSearchParams,
  type Destination,
  type PlannerQuery,
  type PlannerResult,
  type Weather,
} from '@/lib/tripPlanner';
import { cn, formatINR } from '@/lib/utils';

const TripMap = dynamic(() => import('@/components/trip/TripMap').then((m) => m.TripMap), {
  ssr: false,
  loading: () => <div className="skeleton h-full w-full !rounded-none" />,
});

const BUDGETS = [
  { value: 0, label: 'Any budget' },
  { value: 5000, label: 'Under ₹5,000' },
  { value: 10000, label: 'Under ₹10,000' },
  { value: 20000, label: 'Under ₹20,000' },
  { value: 40000, label: 'Under ₹40,000' },
];

type Status = 'loading' | 'ready' | 'error';

export function TripPlannerClient() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();

  const [query, setQuery] = useState<PlannerQuery>(() => parseQuery((k) => params.get(k)));
  const [flat,setFlat]=useState(false);
  const [focusKey,focus]=useState(0);
  const [selectedId, setSelectedId] = useState<string | null>(() => params.get('to'));
  const [searchText, setSearchText] = useState(query.q);
  const [data, setData] = useState<PlannerResult | null>(null);
  const [status, setStatus] = useState<Status>('loading');
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);
  const detailRef = useRef<HTMLDivElement>(null);

  // Keep the URL in sync so any plan can be shared or bookmarked.
  useEffect(() => {
    const qs = toSearchParams(query, { origin: query.origin, to: selectedId ?? undefined }).toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }, [query, selectedId, pathname, router]);

  // Debounce the search box.
  useEffect(() => {
    const t = setTimeout(() => setQuery((q) => (q.q === searchText.trim() ? q : { ...q, q: searchText.trim() })), 400);
    return () => clearTimeout(t);
  }, [searchText]);

  // Fetch trip ideas whenever the query changes (older requests are cancelled).
  useEffect(() => {
    const ctrl = new AbortController();
    setStatus('loading');
    setError('');
    fetch(`/api/trip-planner?${toSearchParams(query)}`, { signal: ctrl.signal })
      .then(async (res) => {
        const json = await res.json().catch(() => null);
        if (!res.ok) throw new Error(json?.error || 'Trip ideas are unavailable right now.');
        return json as PlannerResult;
      })
      .then((result) => {
        if (ctrl.signal.aborted) return;
        setData(result);
        setStatus('ready');
        // Never silently replace an explicit destination when filters exclude it.
        setSelectedId((id) =>
          id ?? result.destinations[0]?.id ?? null
        );
      })
      .catch((e: unknown) => {
        if ((e as Error).name === 'AbortError') return;
        setError((e as Error).message || 'Something went wrong.');
        setData(null);
        setStatus('error');
      });
    return () => ctrl.abort();
  }, [query, reloadKey]);

  const update = useCallback(<K extends keyof PlannerQuery>(key: K, value: PlannerQuery[K]) => {
    setQuery((q) => ({ ...q, [key]: value }));
  }, []);

  const selected = useMemo(
    () => data?.destinations.find((d) => d.id === selectedId) ?? null,
    [data, selectedId]
  );

  const select = (id: string) => {
    setSelectedId(id);
    focus(n=>n+1);
    // On small screens the overview sits below the list: bring it into view.
    if (window.matchMedia('(max-width: 1023px)').matches) {
      requestAnimationFrame(() => detailRef.current?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }));
    }
  };

  const hasFilters =
    query.vibe !== '' || query.q !== '' || query.maxBudget !== 0 || query.sort !== DEFAULT_QUERY.sort;
  const clearFilters = () => {
    setSearchText('');
    setQuery((q) => ({ ...q, vibe: '', q: '', maxBudget: 0, sort: DEFAULT_QUERY.sort }));
  };

  const origins = data?.origins ?? [{ id: query.origin, name: query.origin, lat: 0, lon: 0 }];
  const vibes = (data?.availableVibes ?? []).slice(0, 12);
  const didYouMean =
    typeof data?.didYouMean === 'string' ? data.didYouMean : data?.didYouMean?.name ?? null;

  return (
    <div className="planner container-x pb-24 pt-10">
      {/* ---------------- Filters ---------------- */}
      {status === 'ready' && data && selectedId && !selected && (
        <p role="status" className="mb-4 rounded-xl border border-amber-500/40 p-4">
          Your selected destination is unavailable from {data.origin.name} with these filters.
          Choose another destination or change the filters.
        </p>
      )}
      <section aria-label="Trip filters" className="rounded-3xl border border-white/[0.08] bg-ink-850 p-4 shadow-card sm:p-6">
        <LocateOrigin cities={data?.origins || []} value={query.origin} onChange={id => update('origin', id)} />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_1.6fr]">
          <Field label="Travelling from">
            <div className="relative">
              <MapPin className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" aria-hidden="true" />
              <select
                value={query.origin}
                onChange={(e) => update('origin', e.target.value)}
                className="field appearance-none pl-10 capitalize"
                aria-label="Travelling from"
              >
                {origins.map((o) => (
                  <option key={o.id} value={o.id} className="bg-ink-850">
                    {o.name}
                  </option>
                ))}
              </select>
            </div>
          </Field>
          <Field label="Days">
            <Stepper value={query.days} min={2} max={14} onChange={(v) => update('days', v)} label="days" />
          </Field>
          <Field label="Travellers">
            <Stepper value={query.travelers} min={1} max={12} onChange={(v) => update('travelers', v)} label="travellers" />
          </Field>
          <Field label="Stay">
            <div role="radiogroup" aria-label="Stay type" className="grid grid-cols-4 gap-1 rounded-xl border border-white/10 bg-ink-800 p-1">
              {STAY_TIERS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  role="radio"
                  aria-checked={query.tier === t.id}
                  onClick={() => update('tier', t.id)}
                  className={cn(
                    'min-h-[38px] rounded-lg px-1 text-xs font-semibold transition-colors sm:text-[13px]',
                    query.tier === t.id ? 'bg-white text-ink-950' : 'text-slate-400 hover:text-white'
                  )}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </Field>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_auto_auto]">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" aria-hidden="true" />
            <input
              type="search"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Search places, food or vibes (e.g. beach, tea, snow)"
              aria-label="Search destinations"
              className="field pl-10 pr-10"
              maxLength={60}
            />
            {searchText && (
              <button
                type="button"
                onClick={() => setSearchText('')}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-lg text-slate-400 hover:bg-white/5 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
          <select
            value={query.maxBudget}
            onChange={(e) => update('maxBudget', Number(e.target.value))}
            className="field appearance-none sm:w-44"
            aria-label="Budget per person"
          >
            {BUDGETS.map((b) => (
              <option key={b.value} value={b.value} className="bg-ink-850">
                {b.label}
              </option>
            ))}
          </select>
          <select
            value={query.sort}
            onChange={(e) => update('sort', e.target.value as PlannerQuery['sort'])}
            className="field appearance-none sm:w-44"
            aria-label="Sort by"
          >
            {SORTS.map((s) => (
              <option key={s.id} value={s.id} className="bg-ink-850">
                {s.label}
              </option>
            ))}
          </select>
        </div>

        {vibes.length > 0 && (
          <div className="no-scrollbar -mx-4 mt-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0" role="group" aria-label="Filter by vibe">
            <Chip active={query.vibe === ''} onClick={() => update('vibe', '')}>
              All
            </Chip>
            {vibes.map((v) => (
              <Chip key={v.name} active={query.vibe.toLowerCase() === v.name.toLowerCase()} onClick={() => update('vibe', v.name)}>
                {v.name}
              </Chip>
            ))}
          </div>
        )}
      </section>

      {/* ---------------- Results ---------------- */}
      <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,380px)_minmax(0,1fr)] lg:gap-6">
        {/* List */}
        <section aria-label="Trip ideas" aria-busy={status === 'loading'}>
          <div className="mb-3 flex min-h-[28px] items-center justify-between gap-3">
            <p className="text-sm text-slate-400" aria-live="polite">
              {status === 'ready' && data
                ? `${data.filteredCount} ${data.filteredCount === 1 ? 'place' : 'places'} from ${data.origin.name}`
                : status === 'loading'
                  ? 'Finding trips…'
                  : ''}
            </p>
            {hasFilters && (
              <button type="button" onClick={clearFilters} className="text-sm font-semibold text-brand-gold-400 hover:text-brand-gold-300">
                Clear filters
              </button>
            )}
          </div>

          {status === 'error' ? (
            <StatePanel icon={AlertCircle} title="Couldn’t load trip ideas" text={error}>
              <Button size="sm" variant="secondary" leftIcon={<RefreshCw className="h-4 w-4" />} onClick={() => setReloadKey((k) => k + 1)}>
                Try again
              </Button>
            </StatePanel>
          ) : status === 'loading' && !data ? (
            <ul className="space-y-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <li key={i} className="skeleton h-[104px]" />
              ))}
            </ul>
          ) : data && data.destinations.length === 0 ? (
            <StatePanel icon={SearchX} title="No trips match" text="Try a bigger budget, fewer filters or a different search.">
              <div className="flex flex-wrap justify-center gap-2">
                {didYouMean && (
                  <Button size="sm" onClick={() => setSearchText(didYouMean)}>
                    Try “{didYouMean}”
                  </Button>
                )}
                <Button size="sm" variant="secondary" onClick={clearFilters}>
                  Clear filters
                </Button>
              </div>
            </StatePanel>
          ) : (
            <ul className={cn('space-y-3 transition-opacity max-h-[420px] overflow-y-auto lg:max-h-[1180px] lg:pr-1', status === 'loading' && 'opacity-50')}>
              {data?.destinations.map((d) => (
                <li key={d.id}>
                  <DestinationCard d={d} active={d.id === selectedId} onSelect={() => select(d.id)} />
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Overview */}
        <div ref={detailRef} className="min-w-0 scroll-mt-24">
          {data ? (
            <div className="overflow-hidden rounded-3xl border border-white/[0.08] bg-ink-850 shadow-card">
              <div className="relative h-[340px] border-b border-white/[0.06] sm:h-[440px]">
                {flat ? <TripMap origin={data.origin} destinations={data.destinations} selected={selected} onSelect={select} /> : <Globe origin={data.origin} destinations={data.destinations} selected={selected} onSelect={select} focusKey={focusKey}/>}
                <button type="button" className="earth-view" onClick={()=>setFlat(!flat)}>{flat?'3D globe':'Street map'}</button>
              </div>
              {status==="loading"? <div className="skeleton h-48" aria-label="Updating trip"/>:selected ? (
                <Overview key={[data.origin.id,selected.id,query.days,query.travelers,query.tier,query.maxBudget].join(':')} base={selected} origin={data.origin.name} travelers={query.travelers} tier={query.tier} limit={query.maxBudget} />
              ) : (
                <p className="p-8 text-center text-slate-400">Pick a place to see its budget and day-by-day plan.</p>
              )}
            </div>
          ) : status === 'error' ? null : (
            <div className="space-y-4">
              <div className="skeleton h-[360px] !rounded-3xl" />
              <div className="skeleton h-24" />
              <div className="skeleton h-48" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------------ */

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="mb-1.5 text-xs font-medium text-slate-500">{label}</p>
      {children}
    </div>
  );
}

function Stepper({ value, min, max, onChange, label }: { value: number; min: number; max: number; onChange: (v: number) => void; label: string }) {
  const btn = 'grid h-[46px] w-11 place-items-center text-slate-300 transition-colors hover:bg-white/5 hover:text-white disabled:opacity-30 disabled:hover:bg-transparent';
  return (
    <div className="flex items-center rounded-xl border border-white/10 bg-ink-800">
      <button type="button" className={cn(btn, 'rounded-l-xl')} onClick={() => onChange(value - 1)} disabled={value <= min} aria-label={`Fewer ${label}`}>
        <Minus className="h-4 w-4" />
      </button>
      <output className="flex-1 text-center text-[15px] font-semibold tabular-nums text-white" aria-live="polite">
        {value}
      </output>
      <button type="button" className={cn(btn, 'rounded-r-xl')} onClick={() => onChange(value + 1)} disabled={value >= max} aria-label={`More ${label}`}>
        <Plus className="h-4 w-4" />
      </button>
    </div>
  );
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        'min-h-[36px] flex-shrink-0 rounded-full border px-3.5 text-[13px] font-medium transition-colors',
        active ? 'border-white bg-white text-ink-950' : 'border-white/10 text-slate-300 hover:border-white/25 hover:text-white'
      )}
    >
      {children}
    </button>
  );
}

function StatePanel({ icon: Icon, title, text, children }: { icon: React.ElementType; title: string; text: string; children?: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-white/[0.08] bg-ink-850 px-6 py-12 text-center">
      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/[0.05] text-slate-300">
        <Icon className="h-6 w-6" aria-hidden="true" />
      </span>
      <p className="mt-4 font-display text-lg font-semibold text-white">{title}</p>
      <p className="mt-1 max-w-xs text-sm text-slate-400">{text}</p>
      {children && <div className="mt-5">{children}</div>}
    </div>
  );
}

function DestinationCard({ d, active, onSelect }: { d: Destination; active: boolean; onSelect: () => void }) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={active}
      className={cn(
        'group flex w-full items-start gap-4 rounded-2xl border p-4 text-left transition-[border-color,background-color] duration-200',
        active ? 'border-brand-gold-500/50 bg-brand-gold-500/[0.06]' : 'border-white/[0.08] bg-ink-850 hover:border-white/20 hover:bg-ink-800'
      )}
    >
      <span className="grid h-12 w-12 flex-shrink-0 place-items-center rounded-xl bg-white/[0.05] text-2xl" aria-hidden="true">
        {d.emoji || '📍'}
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex items-start justify-between gap-2">
          <span className="truncate font-display text-base font-semibold text-white">{d.name}</span>
          <span className="flex-shrink-0 text-right">
            <span className="block font-display text-base font-bold text-white">{formatINR(d.pricePerPerson)}</span>
            <span className="block text-[11px] text-slate-500">per person</span>
          </span>
        </span>
        <span className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-400">
          <span>{d.vibe}</span>
          <span>{d.days} days</span>
          <span>{d.distanceKm.toLocaleString('en-IN')} km</span>
          {d.rating > 0 && (
            <span className="inline-flex items-center gap-1">
              <Star className="h-3 w-3 fill-current text-brand-gold-400" aria-hidden="true" />
              {d.rating.toFixed(1)}
            </span>
          )}
        </span>
        {d.activeTripsCount > 0 && (
          <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[11px] font-semibold text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
            {d.activeTripsCount} live {d.activeTripsCount === 1 ? 'trip' : 'trips'} in the app
          </span>
        )}
      </span>
    </button>
  );
}

/* ------------------------------------------------------------------------ */

function Overview({ base, origin, travelers,tier,limit }: { base: Destination; origin: string; travelers: number;tier:string;limit:number }) {
  const plan=useBudget(base,['sw:trip:v1',origin,base.id,base.days,travelers,tier,limit].join(':'),limit);
  const d=plan.trip;
  return (
    <div className="anim-fade p-5 sm:p-8">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-slate-500">
            {d.place} · {d.vibe}
          </p>
          <h2 className="mt-1.5 font-display text-3xl font-bold text-white sm:text-4xl">
            {d.name} <span aria-hidden="true">{d.emoji}</span>
          </h2>
          {(d.tagline || d.seasonNote) && <p className="mt-2 max-w-xl text-slate-400">{d.tagline || d.seasonNote}</p>}
        </div>
        {d.rating > 0 && (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-1.5 text-sm font-semibold text-white">
            <Star className="h-4 w-4 fill-current text-brand-gold-400" aria-hidden="true" />
            {d.rating.toFixed(1)}
          </span>
        )}
      </div>

      <BudgetEditor plan={plan} origin={origin} count={travelers}/>
      {/* Key numbers */}
      <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Stat label="Duration" value={d.days+" days"} highlight />
        <Stat label="Per day" value={formatINR(d.pricePerPerson/d.days)} />
        <Stat label={`From ${origin}`} value={`${d.distanceKm.toLocaleString('en-IN')} km`} />
        <Stat label="Stay per night" value={formatINR(d.stayPerNight)} />
      </dl>
      <p className="mt-2 text-xs text-slate-500">{d.budgetNote}</p>

      <div className="mt-8 grid gap-8 xl:grid-cols-[1.2fr_1fr]">
        {/* Budget */}
        <Block title="Where the money goes" icon={RouteIcon}>
          <BudgetBar items={d.budgetBreakdown} total={d.pricePerPerson} />
        </Block>
        {/* Weather */}
        <WeatherBlock lat={d.lat} lon={d.lon} seasonNote={d.seasonNote} />
      </div>

      {/* Getting there */}
      {d.howToGetThere.length > 0 && (
        <Block title={`Getting there from ${origin}`} icon={MapPin} className="mt-8">
          <ul className="grid gap-3 sm:grid-cols-2">
            {d.howToGetThere.map((t) => (
              <li key={t.mode} className="flex items-start gap-3 rounded-2xl border border-white/[0.07] bg-ink-800/60 p-4">
                <span className="text-xl" aria-hidden="true">{t.icon}</span>
                <div className="min-w-0 flex-1">
                  <p className="flex items-baseline justify-between gap-2">
                    <span className="font-semibold text-white">{t.mode}</span>
                    <span className="font-display font-bold text-white">{formatINR(t.price)}</span>
                  </p>
                  <p className="mt-0.5 text-xs text-slate-400">{t.detail}</p>
                  <p className="mt-0.5 text-[11px] text-slate-500">{t.unit}</p>
                </div>
              </li>
            ))}
          </ul>
        </Block>
      )}

      {/* Day by day */}
      {d.structuredPlan.length > 0 && (
        <Block title={`${d.structuredPlan.length}-day plan`} icon={CalendarDays} className="mt-8">
          <ol id="itinerary" className="scroll-mt-28 relative space-y-4 before:absolute before:bottom-3 before:left-[15px] before:top-3 before:w-px before:bg-white/[0.08]">
            {d.structuredPlan.map((day) => (
              <li key={day.day} className="relative flex gap-4">
                <span className="relative z-10 grid h-8 w-8 flex-shrink-0 place-items-center rounded-full border border-brand-gold-500/40 bg-ink-850 text-xs font-bold text-brand-gold-400">
                  {day.day}
                </span>
                <div className="flex-1 rounded-2xl border border-white/[0.07] bg-ink-800/60 p-4">
                  <small className="text-brand-gold-400">{dayLabel(plan.draft.start,day.day)}</small>
                  <p className="font-semibold text-white">{day.title.replace(/^Day \d+ · /, '')}</p>
                  <ul className="mt-2 space-y-1.5">
                    {day.items.map((item,index) => {
                      const { emoji, text } = splitEmoji(item);
                      return (
                        <li key={index} className="flex gap-2 text-sm text-slate-300">
                          <span className="w-5 flex-shrink-0 text-center" aria-hidden="true">{emoji || '•'}</span>
                          <span>{text}</span>
                        </li>
                      );
                    })}
                  </ul>
                  <DayEditor plan={plan} day={day.day}/>
                </div>
              </li>
            ))}
          </ol>
        </Block>
      )}

      {/* Local knowledge */}
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        <ListCard title="Must eat" icon={UtensilsCrossed} items={d.mustEat} />
        <ListCard title="Pro tips" icon={Lightbulb} items={d.proTips} />
        <ListCard title="Avoid" icon={Ban} items={d.avoidThis} />
      </div>

      {/* CTA */}
      <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-brand-gold-500/25 bg-brand-gold-500/[0.06] p-5 sm:flex-row sm:items-center sm:p-6">
        <div className="flex items-start gap-3">
          <UsersRound className="mt-0.5 h-5 w-5 flex-shrink-0 text-brand-gold-400" aria-hidden="true" />
          <div>
            <p className="font-semibold text-white">
              {d.activeTripsCount > 0
                ? `${d.activeTripsCount} ${d.activeTripsCount === 1 ? 'trip is' : 'trips are'} heading to ${d.name} on SharingWala`
                : `Find travel buddies for ${d.name}`}
            </p>
            <p className="mt-0.5 text-sm text-slate-400">
              Join a verified group or post your own trip in Stranger Mode and split the costs.
            </p>
          </div>
        </div>
        <Button href="/download" size="md" leftIcon={<Smartphone className="h-4 w-4" />} className="flex-shrink-0">
          Plan it in the app
        </Button>
      </div>

      <p className="mt-4 text-xs leading-relaxed text-slate-500">
        Prices are estimates for planning, calculated from distance, stay type and group size. Actual fares and
        hotel rates vary by date and availability.
      </p>
    </div>
  );
}

function Stat({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className={cn('rounded-2xl border p-4', highlight ? 'border-brand-gold-500/30 bg-brand-gold-500/[0.06]' : 'border-white/[0.07] bg-ink-800/60')}>
      <dt className="truncate text-xs text-slate-400">{label}</dt>
      <dd className="mt-1 font-display text-xl font-bold text-white sm:text-2xl">{value}</dd>
    </div>
  );
}

function Block({ title, icon: Icon, children, className }: { title: string; icon: React.ElementType; children: React.ReactNode; className?: string }) {
  return (
    <section className={className}>
      <h3 className="mb-4 flex items-center gap-2 font-display text-lg font-semibold text-white">
        <Icon className="h-4 w-4 text-slate-500" aria-hidden="true" />
        {title}
      </h3>
      {children}
    </section>
  );
}

function ListCard({ title, icon: Icon, items }: { title: string; icon: React.ElementType; items: string[] }) {
  if (!items?.length) return null;
  return (
    <div className="rounded-2xl border border-white/[0.07] bg-ink-800/60 p-5">
      <p className="flex items-center gap-2 font-semibold text-white">
        <Icon className="h-4 w-4 text-brand-gold-400" aria-hidden="true" />
        {title}
      </p>
      <ul className="mt-3 space-y-2 text-sm text-slate-300">
        {items.slice(0, 5).map((i) => (
          <li key={i} className="flex gap-2">
            <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-slate-500" aria-hidden="true" />
            {i}
          </li>
        ))}
      </ul>
    </div>
  );
}

const WEATHER_LABEL: Record<string, string> = {
  clearsky_day: 'Clear',
  partlycloudy_day: 'Partly cloudy',
  cloudy: 'Cloudy',
  fog: 'Fog',
  rain: 'Rain',
  rainshowers_day: 'Showers',
  snow: 'Snow',
};
const WEATHER_ICON: Record<string, string> = {
  clearsky_day: '☀️',
  partlycloudy_day: '⛅',
  cloudy: '☁️',
  fog: '🌫️',
  rain: '🌧️',
  rainshowers_day: '🌦️',
  snow: '❄️',
};

/** Live forecast. Only real Open-Meteo data is shown; estimates are hidden. */
function WeatherBlock({ lat, lon, seasonNote }: { lat: number; lon: number; seasonNote: string }) {
  const [w, setW] = useState<Weather | null>(null);
  const [state, setState] = useState<'loading' | 'ready' | 'none'>('loading');

  useEffect(() => {
    const ctrl = new AbortController();
    setState('loading');
    fetch(`/api/trip-planner/weather?lat=${lat}&lon=${lon}`, { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((json: Weather | null) => {
        if (json && json.source === 'Open-Meteo') {
          setW(json);
          setState('ready');
        } else setState('none');
      })
      .catch((e) => (e as Error).name !== 'AbortError' && setState('none'));
    return () => ctrl.abort();
  }, [lat, lon]);

  return (
    <Block title="Weather now" icon={CloudSun}>
      {state === 'loading' ? (
        <div className="skeleton h-[148px]" />
      ) : state === 'ready' && w ? (
        <div className="rounded-2xl border border-white/[0.07] bg-ink-800/60 p-4">
          <div className="flex items-center gap-4">
            <span className="text-4xl" aria-hidden="true">{WEATHER_ICON[w.now.symbol] ?? '🌤️'}</span>
            <div>
              <p className="font-display text-3xl font-bold text-white">{w.now.temp}°C</p>
              <p className="text-sm text-slate-400">{WEATHER_LABEL[w.now.symbol] ?? 'Fair'}</p>
            </div>
            <div className="ml-auto space-y-1 text-xs text-slate-400">
              <p className="flex items-center gap-1.5"><Wind className="h-3.5 w-3.5" aria-hidden="true" />{w.now.wind} km/h</p>
              <p className="flex items-center gap-1.5"><Droplets className="h-3.5 w-3.5" aria-hidden="true" />{w.now.humidity}%</p>
            </div>
          </div>
          {w.days.length > 0 && (
            <ul className="mt-4 grid grid-cols-5 gap-1 border-t border-white/[0.06] pt-3 text-center">
              {w.days.slice(0, 5).map((day) => (
                <li key={day.date} className="text-xs">
                  <p className="text-slate-500">{new Date(day.date).toLocaleDateString('en-IN', { weekday: 'short' })}</p>
                  <p className="my-1 text-base" aria-hidden="true">{WEATHER_ICON[day.symbol] ?? '🌤️'}</p>
                  <p className="font-semibold text-white">{day.max}°</p>
                  <p className="text-slate-500">{day.min}°</p>
                  <span className="sr-only">{WEATHER_LABEL[day.symbol] ?? ''}</span>
                </li>
              ))}
            </ul>
          )}
          <p className="mt-3 text-[11px] text-slate-500">Forecast by Open-Meteo</p>
        </div>
      ) : (
        <div className="rounded-2xl border border-white/[0.07] bg-ink-800/60 p-4 text-sm text-slate-400">
          <p>Live weather isn’t available right now.</p>
          {seasonNote && <p className="mt-1 text-slate-300">Typical conditions: {seasonNote}</p>}
        </div>
      )}
    </Block>
  );
}

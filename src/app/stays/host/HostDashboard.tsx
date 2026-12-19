'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { CalendarOff, Eye, Home, Inbox, MoreHorizontal, Pause, Pencil, Play, Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { EmptyState, Modal, Notice, Skeleton, Tabs, useToast } from '@/components/sw/ui';
import { BookingRow, Photo, RatingBadge } from '@/components/stays/kit';
import { RangeCalendar } from '@/components/stays/RangeCalendar';
import { PageTitle, SignedIn } from '@/components/stays/Gate';
import { useKyc } from '@/components/stays/Kyc';
import { errorMessage } from '@/lib/sw/api';
import { homestayApi, inr, stayTypeLabel, todayIst, type Booking, type MyStay } from '@/lib/sw/homestay';
import { cn } from '@/lib/utils';
import { PushPrompt } from '@/components/stays/PushPrompt';

type Tab = 'requests' | 'upcoming' | 'stays' | 'past';
const STATUS: Record<Exclude<Tab, 'stays'>, string> = { requests: 'PENDING', upcoming: 'UPCOMING', past: 'PAST' };

export function HostDashboard() {
  return (
    <SignedIn title="Host your home on SharingWala" body="Sign in to list your home, manage requests and block dates.">
      <Dashboard />
    </SignedIn>
  );
}

function Dashboard() {
  const sp = useSearchParams();
  const router = useRouter();
  const toast = useToast();
  const { run } = useKyc();
  const initial = (sp.get('tab') as Tab) || 'requests';
  const [tab, setTabState] = useState<Tab>(initial);
  const [stays, setStays] = useState<MyStay[] | null>(null);
  const [bookings, setBookings] = useState<Booking[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [menu, setMenu] = useState<string | null>(null);
  const [blocking, setBlocking] = useState<MyStay | null>(null);
  const [blocked, setBlocked] = useState<string[]>([]);
  const [deleting, setDeleting] = useState<MyStay | null>(null);
  const [busy, setBusy] = useState(false);

  const setTab = (t: Tab) => {
    setTabState(t);
    router.replace(`/stays/host?tab=${t}`, { scroll: false });
  };

  const loadStays = useCallback(() => {
    homestayApi
      .myStays()
      .then(setStays)
      .catch((e) => {
        setError(errorMessage(e));
        setStays([]);
      });
  }, []);
  useEffect(loadStays, [loadStays]);

  useEffect(() => {
    if (tab === 'stays') return;
    setBookings(null);
    homestayApi
      .hostBookings(STATUS[tab])
      .then((r) => setBookings(r.data ?? []))
      .catch((e) => {
        setError(errorMessage(e));
        setBookings([]);
      });
  }, [tab]);

  // New hosts land on their listings.
  useEffect(() => {
    if (stays && stays.length === 0 && !sp.get('tab')) setTabState('stays');
  }, [stays, sp]);

  useEffect(() => {
    if (!menu) return;
    const close = () => setMenu(null);
    window.addEventListener('click', close);
    return () => window.removeEventListener('click', close);
  }, [menu]);

  const pending = stays?.reduce((n, s) => n + s.pendingRequests, 0) ?? 0;
  const upcoming = stays?.reduce((n, s) => n + s.upcomingBookings, 0) ?? 0;
  const live = stays?.filter((s) => s.isActive && !s.isSuspended).length ?? 0;

  async function toggle(s: MyStay) {
    const res = await run(() => homestayApi.setActive(s.id, !s.isActive));
    if (res) {
      toast(s.isActive ? 'Paused. Guests can’t book it for now.' : 'Your stay is live again');
      loadStays();
    }
  }

  async function saveBlocked() {
    if (!blocking) return;
    setBusy(true);
    const res = await run(() => homestayApi.setBlocked(blocking.id, [...blocked].sort()));
    setBusy(false);
    if (res) {
      toast('Calendar updated');
      setBlocking(null);
      loadStays();
    }
  }

  async function remove() {
    if (!deleting) return;
    setBusy(true);
    const res = await run(() => homestayApi.deleteStay(deleting.id));
    setBusy(false);
    if (res) {
      toast('Listing removed');
      setDeleting(null);
      loadStays();
    }
  }

  return (
    <div className="container-x max-w-5xl">
      <PageTitle eyebrow="HomelyStay" title="Hosting">
        <Button href="/stays/host/new" leftIcon={<Plus className="h-4 w-4" />}>
          Add a stay
        </Button>
      </PageTitle>

      <PushPrompt role="host" className="mt-6" />

      {/* Stats */}
      <div className="mt-8 grid grid-cols-3 gap-3">
        {[
          { label: 'Requests', value: pending, tone: pending > 0 },
          { label: 'Upcoming', value: upcoming },
          { label: 'Live stays', value: live },
        ].map((st) => (
          <div key={st.label} className={cn('rounded-3xl border p-4 sm:p-5', st.tone ? 'border-brand-gold-500/40 bg-brand-gold-500/[0.07]' : 'border-white/[0.08] bg-ink-850')}>
            <p className="font-display text-2xl font-extrabold text-white sm:text-3xl">{stays === null ? '–' : st.value}</p>
            <p className="mt-1 text-xs font-semibold text-slate-400 sm:text-sm">{st.label}</p>
          </div>
        ))}
      </div>

      <Tabs
        className="mt-8"
        value={tab}
        onChange={setTab}
        items={[
          { value: 'requests', label: 'Requests', count: pending },
          { value: 'upcoming', label: 'Upcoming' },
          { value: 'stays', label: 'My stays' },
          { value: 'past', label: 'Past' },
        ]}
      />

      {error && <p className="mt-4 text-sm text-rose-400">{error}</p>}

      <div className="mt-6">
        {tab !== 'stays' ? (
          <div className="space-y-3">
            {bookings === null
              ? Array.from({ length: 3 }, (_, i) => <Skeleton key={i} className="h-32 rounded-3xl" />)
              : bookings.map((b) => <BookingRow key={b.id} booking={b} />)}
            {bookings?.length === 0 && (
              <EmptyState
                icon={<Inbox className="h-7 w-7" />}
                title={tab === 'requests' ? 'No requests right now' : tab === 'upcoming' ? 'No upcoming guests' : 'Nothing here yet'}
                body={
                  tab === 'requests'
                    ? 'When a guest asks to stay, you’ll see it here and get a notification in the app.'
                    : 'Confirmed and finished bookings will appear here.'
                }
                action={stays?.length === 0 ? <Button href="/stays/host/new">List your first stay</Button> : undefined}
              />
            )}
          </div>
        ) : stays === null ? (
          <div className="grid gap-4 sm:grid-cols-2">
            {Array.from({ length: 2 }, (_, i) => (
              <Skeleton key={i} className="h-72 rounded-3xl" />
            ))}
          </div>
        ) : stays.length === 0 ? (
          <EmptyState
            icon={<Home className="h-7 w-7" />}
            title="List your first homestay"
            body="Add photos, set your price and you’re live in minutes. You approve every guest, and they pay you directly."
            action={
              <Button href="/stays/host/new" leftIcon={<Plus className="h-4 w-4" />}>
                List your home
              </Button>
            }
          />
        ) : (
          <div className="grid gap-5 sm:grid-cols-2">
            {stays.map((s) => {
              const state = s.isSuspended ? 'Suspended' : s.isActive ? 'Live' : 'Paused';
              return (
                <article key={s.id} className="overflow-hidden rounded-3xl border border-white/[0.08] bg-ink-850">
                  <div className="relative">
                    <Photo src={s.coverImage} alt={s.title} className="aspect-[16/9] w-full" />
                    <span
                      className={cn(
                        'on-dark absolute left-3 top-3 rounded-full px-2.5 py-1 text-xs font-bold',
                        state === 'Live' ? 'bg-emerald-500 text-white' : state === 'Paused' ? 'bg-black/60 text-white' : 'bg-rose-500 text-white'
                      )}
                    >
                      {state}
                    </span>
                    <div className="absolute right-3 top-3">
                      <button
                        type="button"
                        aria-label="More actions"
                        onClick={(e) => {
                          e.stopPropagation();
                          setMenu(menu === s.id ? null : s.id);
                        }}
                        className="grid h-9 w-9 place-items-center rounded-full bg-white/90 text-slate-900 shadow"
                      >
                        <MoreHorizontal className="h-5 w-5" />
                      </button>
                      {menu === s.id && (
                        <div className="absolute right-0 top-11 z-10 w-48 rounded-2xl border border-white/10 bg-ink-850 p-1.5 shadow-2xl" onClick={(e) => e.stopPropagation()}>
                          <MenuItem Icon={Eye} label="View as guest" href={`/stays/${s.id}`} />
                          <MenuItem Icon={Pencil} label="Edit listing" href={`/stays/host/edit/${s.id}`} />
                          <MenuItem
                            Icon={Trash2}
                            label="Delete"
                            danger
                            onClick={() => {
                              setMenu(null);
                              setDeleting(s);
                            }}
                          />
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="p-5">
                    <div className="flex items-start justify-between gap-3">
                      <Link href={`/stays/${s.id}`} className="line-clamp-1 font-display font-bold text-white hover:text-brand-gold-400">
                        {s.title}
                      </Link>
                      <RatingBadge stay={s} className="flex-shrink-0" />
                    </div>
                    <p className="mt-0.5 text-sm text-slate-400">
                      {stayTypeLabel(s.stayType)} · {s.locationLabel}
                    </p>
                    <p className="mt-2 text-sm text-white">
                      <span className="font-bold">{inr(s.pricePerNight)}</span> <span className="text-slate-400">/ night</span>
                    </p>
                    {s.isSuspended && (
                      <Notice tone="error" className="mt-3 text-xs">
                        Suspended by SharingWala{s.suspendedReason ? `: ${s.suspendedReason}` : ''}. Contact support to restore it.
                      </Notice>
                    )}
                    <div className="mt-3 flex flex-wrap gap-2 text-xs">
                      {s.pendingRequests > 0 && (
                        <button type="button" onClick={() => setTab('requests')} className="rounded-full bg-brand-gold-500/15 px-2.5 py-1 font-bold text-brand-gold-400">
                          {s.pendingRequests} request{s.pendingRequests === 1 ? '' : 's'}
                        </button>
                      )}
                      {s.upcomingBookings > 0 && (
                        <span className="rounded-full bg-emerald-400/15 px-2.5 py-1 font-bold text-emerald-400">{s.upcomingBookings} upcoming</span>
                      )}
                      {s.blockedDates.filter((d) => d >= todayIst()).length > 0 && (
                        <span className="rounded-full bg-white/[0.06] px-2.5 py-1 font-semibold text-slate-400">
                          {s.blockedDates.filter((d) => d >= todayIst()).length} blocked nights
                        </span>
                      )}
                    </div>
                    <div className="mt-5 grid grid-cols-2 gap-2">
                      <Button
                        variant="secondary"
                        size="sm"
                        disabled={s.isSuspended}
                        onClick={() => toggle(s)}
                        leftIcon={s.isActive ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                      >
                        {s.isActive ? 'Pause' : 'Go live'}
                      </Button>
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => {
                          setBlocked(s.blockedDates.filter((d) => d >= todayIst()));
                          setBlocking(s);
                        }}
                        leftIcon={<CalendarOff className="h-4 w-4" />}
                      >
                        Block dates
                      </Button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      <Modal
        open={blocking !== null}
        onClose={() => setBlocking(null)}
        title="Block dates"
        description="Tap nights when you can’t host. Guests won’t be able to book them."
        size="lg"
        footer={
          <div className="flex items-center justify-between gap-3">
            <span className="text-sm text-slate-400">
              {blocked.length} night{blocked.length === 1 ? '' : 's'} blocked
            </span>
            <Button onClick={saveBlocked} isLoading={busy}>
              Save calendar
            </Button>
          </div>
        }
      >
        <RangeCalendar
          mode="multi"
          checkIn={null}
          checkOut={null}
          onChange={() => {}}
          selected={blocked}
          onToggle={(d) => setBlocked((b) => (b.includes(d) ? b.filter((x) => x !== d) : [...b, d]))}
        />
      </Modal>

      <Modal
        open={deleting !== null}
        onClose={() => setDeleting(null)}
        title="Delete this listing?"
        description={`“${deleting?.title}” will be removed from HomelyStay. You can’t delete a stay that has upcoming bookings.`}
        size="sm"
        footer={
          <div className="flex justify-end gap-2">
            <Button variant="ghost" onClick={() => setDeleting(null)}>
              Keep it
            </Button>
            <Button className="bg-rose-500 text-white hover:bg-rose-400" onClick={remove} isLoading={busy}>
              Delete
            </Button>
          </div>
        }
      />
    </div>
  );
}

function MenuItem({ Icon, label, href, onClick, danger }: { Icon: typeof Eye; label: string; href?: string; onClick?: () => void; danger?: boolean }) {
  const cls = cn(
    'flex min-h-[40px] w-full items-center gap-2.5 rounded-xl px-3 text-sm font-medium hover:bg-white/[0.06]',
    danger ? 'text-rose-400' : 'text-slate-200'
  );
  return href ? (
    <Link href={href} className={cls}>
      <Icon className="h-4 w-4" /> {label}
    </Link>
  ) : (
    <button type="button" onClick={onClick} className={cls}>
      <Icon className="h-4 w-4" /> {label}
    </button>
  );
}

'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, BadgeCheck, CalendarDays, MapPin, MessageCircle, Minus, Plus, ShieldCheck, Smartphone, Star, Users } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { EmptyState, Field, Modal, Notice, Skeleton, Stars, inputClass, useToast } from '@/components/sw/ui';
import { DriverAvatar, ModeIcon, Price, RequestPill, RouteLine } from '@/components/rides/kit';
import { useAuth } from '@/lib/sw/auth';
import { errorMessage } from '@/lib/sw/api';
import { ridesApi, type RideDetails } from '@/lib/sw/rides';
import { chatApi } from '@/lib/sw/chat';
import { inr } from '@/lib/sw/homestay';
import { track } from '@/lib/firebase';
import { cn } from '@/lib/utils';

export function RideDetailsView({ id }: { id: string }) {
  const router = useRouter();
  const toast = useToast();
  const { user, requireLogin } = useAuth();
  const [ride, setRide] = useState<RideDetails | null>(null);
  const [error, setError] = useState('');
  const [sheet, setSheet] = useState<'request' | 'rate' | null>(null);

  const request = useRef(0);
  const load = useCallback(() => {
    const seq = ++request.current;
    setError('');
    ridesApi.ride(id)
      .then(data => { if (seq === request.current) setRide(data); })
      .catch(e => { if (seq === request.current) setError(errorMessage(e)); });
  }, [id]);

  useEffect(() => {
    setRide(null);
    setSheet(null);
    load();
    return () => { request.current++; };
  }, [load, user?.id]);

  if (error && !ride) {
    return (
      <div className="container-x max-w-3xl">
        <EmptyState
          icon={<MapPin className="h-7 w-7" />}
          title="This ride isn’t available"
          body={error}
          action={<div className="flex flex-wrap justify-center gap-2">
            <Button onClick={load}>Try again</Button>
            <Button variant="secondary" href="/rides">Find other rides</Button>
          </div>}
        />
      </div>
    );
  }

  if (!ride) {
    return (
      <div className="container-x max-w-5xl space-y-4">
        <Skeleton className="h-10 w-48" />
        <Skeleton className="h-72" />
      </div>
    );
  }

  const isOwn = Boolean(user && ride.driverId === user.id);
  const reqStatus = ride.userBooking?.status ?? ride.requestStatus ?? 'none';
  const hasRequest = reqStatus !== 'none' && reqStatus !== 'cancelled' && reqStatus !== 'rejected';
  const bookable = !ride.scheduleOnly && !isOwn && !ride.isExpired && ride.status === 'available' && ride.availableSeats > 0 && !hasRequest;

  const openRequest = async () => {
    if (!(await requireLogin('Sign in to request a seat'))) return;
    setSheet('request');
  };

  const message = async () => {
    if (!(await requireLogin('Sign in to message the driver'))) return;
    try {
      const conv = await chatApi.direct(ride.driverId);
      router.push(`/messages/${encodeURIComponent(conv.id)}`);
    } catch (e) {
      toast(errorMessage(e));
    }
  };

  const action = isOwn ? (
    <Notice tone="info">This is your ride. Manage requests and start the trip in the SharingWala app.</Notice>
  ) : ride.scheduleOnly ? (
    <div className="space-y-3">
      <Notice tone="info">This is a recurring commute. Ask the driver about your travel date, available seats and cost before making plans.</Notice>
      <Button className="w-full" leftIcon={<MessageCircle className="h-4 w-4" />} onClick={message}>
        Ask the driver
      </Button>
    </div>
  ) : hasRequest ? (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <span className="text-sm font-semibold text-slate-300">Your request</span>
        <RequestPill status={reqStatus} />
      </div>
      {ride.userBooking && (
        <p className="text-sm text-slate-400">
          {ride.userBooking.seatsRequested} seat{ride.userBooking.seatsRequested === 1 ? '' : 's'}
          {ride.userBooking.totalFare > 0 && ` · ${inr(ride.userBooking.totalFare)} to share with the driver`}
        </p>
      )}
      {reqStatus === 'pending' && <p className="text-sm text-slate-500">The driver usually replies within an hour. We’ll notify you.</p>}
      {reqStatus === 'accepted' && (
        <Notice tone="success">Seat confirmed! Open the app on the day for live tracking and SOS.</Notice>
      )}
      <Button variant="secondary" className="w-full" leftIcon={<MessageCircle className="h-4 w-4" />} onClick={message}>
        Message driver
      </Button>
      {ride.canSubmitFeedback && (
        <Button className="w-full" leftIcon={<Star className="h-4 w-4" />} onClick={() => setSheet('rate')}>
          Rate this ride
        </Button>
      )}
    </div>
  ) : bookable ? (
    <div className="space-y-3">
      <Button size="lg" className="w-full" onClick={openRequest}>
        Request a seat
      </Button>
      <Button variant="secondary" className="w-full" leftIcon={<MessageCircle className="h-4 w-4" />} onClick={message}>
        Ask the driver
      </Button>
      <p className="text-center text-xs text-slate-500">Free to request. Nothing is charged online.</p>
    </div>
  ) : (
    <Notice tone="warn">
      {ride.availableSeats <= 0 ? 'This ride is full.' : 'This ride is no longer taking requests.'}{' '}
      <Link href="/rides" className="font-semibold underline">
        Find another ride
      </Link>
    </Notice>
  );

  return (
    <div className="container-x max-w-5xl">
      <Link href="/rides" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-400 hover:text-white">
        <ArrowLeft className="h-4 w-4" /> All rides
      </Link>

      <div className="mt-5 grid gap-6 lg:grid-cols-[1fr_340px]">
        <div className="space-y-6">
          {/* Route */}
          <section className="rounded-3xl border border-white/[0.08] bg-ink-850 p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-400">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.05] px-2.5 py-1">
                <ModeIcon mode={ride.mode} className="h-3.5 w-3.5" /> {ride.mode === 'bikepool' ? 'Bikepool' : 'Carpool'}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.05] px-2.5 py-1">
                <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" /> {ride.date}
              </span>
              {ride.rideType === 'recurring' && <span className="rounded-full bg-sky-400/10 px-2.5 py-1 text-sky-300">Recurring route</span>}
              {ride.isWomenOnly && <span className="rounded-full bg-pink-500/10 px-2.5 py-1 text-pink-300">Women only</span>}
            </div>
            <div className="my-4 flex flex-wrap gap-3 text-sm font-bold">
              <a className="rounded-full bg-brand-gold-500 px-4 py-3 text-ink-950" href={'sharingwala://open/r/ride/' + encodeURIComponent(id)}>Open in app</a>
              <button type="button" className="rounded-full border border-current px-4 py-3" onClick={async () => {
                const url = new URL('/r/ride/' + encodeURIComponent(id), window.location.origin).href;
                try {
                  if (navigator.share) await navigator.share({ title: 'SharingWala ride', url });
                  else {
                    await navigator.clipboard.writeText(url);
                    toast('Ride link copied.');
                  }
                } catch (error) {
                  if (!(error instanceof DOMException && error.name === 'AbortError')) window.prompt('Copy ride link', url);
                }
              }}>Share ride</button>
              <a className="rounded-full border border-current px-4 py-3" href="/download">Get the app</a>
            </div>
            <h1 className="sr-only">
              {ride.origin} to {ride.destination}
            </h1>
            <RouteLine className="mt-6 text-lg" from={ride.origin} to={ride.destination} fromTime={ride.departureTime} />

            {ride.stopsTimeline?.length > 2 && (
              <details className="mt-6 rounded-2xl border border-white/[0.06] p-4">
                <summary className="cursor-pointer text-sm font-semibold text-slate-300">
                  {ride.stopsTimeline.length} stops on the way
                </summary>
                <ol className="mt-3 space-y-2 text-sm text-slate-400">
                  {ride.stopsTimeline.map((s) => (
                    <li key={s.id} className="flex justify-between gap-3">
                      <span>{s.name}</span>
                      {s.time && <span className="text-slate-500">{s.time}</span>}
                    </li>
                  ))}
                </ol>
              </details>
            )}

            <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {[
                ...(ride.scheduleOnly ? [
                  { k: 'Departure', v: ride.departureTime },
                  { k: 'Capacity', v: String(ride.totalSeats) },
                  { k: 'Return', v: ride.returnTime || 'Ask the driver' },
                ] : [
                { k: 'Seats left', v: `${Math.max(0, ride.availableSeats)} of ${ride.totalSeats}` },
                { k: 'Cost share', v: ride.isFree ? 'Free' : `${inr(ride.pricePerSeat)} / seat` },
                { k: 'Meeting point', v: ride.meetingPoint },
                ]),
              ].map((f) => (
                <div key={f.k} className="rounded-2xl bg-white/[0.03] p-3">
                  <dt className="text-xs font-semibold text-slate-500">{f.k}</dt>
                  <dd className="mt-1 text-sm font-semibold text-white">{f.v}</dd>
                </div>
              ))}
            </dl>
          </section>

          {/* Driver + vehicle */}
          <section className="rounded-3xl border border-white/[0.08] bg-ink-850 p-6">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500">Your driver</h2>
            <div className="mt-4 flex items-center gap-4">
              <DriverAvatar ride={ride} className="h-14 w-14 text-base" />
              <div className="min-w-0">
                <p className="flex items-center gap-1.5 font-display text-lg font-bold text-white">
                  {ride.driverName}
                  {ride.isVerified && <BadgeCheck className="h-5 w-5 text-emerald-400" aria-label="Verified driver" />}
                </p>
                <p className="mt-0.5 flex flex-wrap items-center gap-x-3 text-sm text-slate-400">
                  {ride.rating > 0 && (
                    <span className="inline-flex items-center gap-1">
                      <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" aria-hidden="true" /> {ride.rating.toFixed(1)}
                    </span>
                  )}
                  <span>{ride.totalRides} rides offered</span>
                </p>
              </div>
            </div>
            <div className="mt-5 flex items-center gap-3 rounded-2xl bg-white/[0.03] p-4">
              <ModeIcon mode={ride.mode} className="h-5 w-5 text-brand-gold-400" />
              <p className="text-sm text-slate-300">
                <span className="font-semibold text-white">{ride.vehicleName}</span>
                {ride.vehicleColor && <span className="text-slate-500"> · {ride.vehicleColor}</span>}
                <span className="block text-xs text-slate-500">Number plate is shared once your seat is confirmed.</span>
              </p>
            </div>
            {ride.notes && <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-slate-400">{ride.notes}</p>}
          </section>

          {/* Safety */}
          <section className="flex gap-4 rounded-3xl border border-emerald-400/20 bg-emerald-400/[0.05] p-6">
            <ShieldCheck className="h-6 w-6 flex-shrink-0 text-emerald-400" aria-hidden="true" />
            <div>
              <h2 className="font-semibold text-white">Ride safe with SharingWala</h2>
              <p className="mt-1 text-sm text-slate-400">
                Your phone number stays private. On the day, open the app for live tracking, sharing your trip with family and one-tap SOS.
              </p>
              <Link href="/download" className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-gold-400 hover:underline">
                <Smartphone className="h-4 w-4" /> Get the app
              </Link>
            </div>
          </section>
        </div>

        {/* Sticky action card */}
        <aside id="ride-action" className="scroll-mt-24 lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-3xl border border-white/[0.08] bg-ink-850 p-6">
            <div className="flex items-baseline justify-between gap-3">
              <Price ride={ride} className="text-2xl" />
              <span className="inline-flex items-center gap-1.5 text-sm text-slate-400">
                <Users className="h-4 w-4" aria-hidden="true" /> {ride.scheduleOnly ? 'Schedule' : Math.max(0, ride.availableSeats) + ' left'}
              </span>
            </div>
            <div className="mt-5">{action}</div>
          </div>
        </aside>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/[0.08] bg-ink-900/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur lg:hidden">
        <div className="mx-auto flex max-w-xl items-center justify-between gap-3">
          <div className="min-w-0"><Price ride={ride} className="text-lg" /><p className="text-xs text-slate-400">{ride.scheduleOnly ? ride.departureTime : Math.max(0, ride.availableSeats) + ' seats left'}</p></div>
          <a href="#ride-action" className="inline-flex h-11 shrink-0 items-center rounded-full bg-brand-gold-500 px-6 text-sm font-bold text-ink-950 on-dark">Continue</a>
        </div>
      </div>
      <div className="h-20 lg:hidden" aria-hidden="true" />

      <RequestSheet
        open={sheet === 'request'}
        ride={ride}
        onClose={() => setSheet(null)}
        onDone={() => {
          setSheet(null);
          toast('Request sent! We’ll let you know when the driver replies.');
          track('ride_seat_requested', { mode: ride.mode });
          load();
        }}
      />
      <RateSheet
        open={sheet === 'rate'}
        ride={ride}
        onClose={() => setSheet(null)}
        onDone={() => {
          setSheet(null);
          toast('Thanks for rating your ride!');
          load();
        }}
      />
    </div>
  );
}

function RequestSheet({ open, ride, onClose, onDone }: { open: boolean; ride: RideDetails; onClose: () => void; onDone: () => void }) {
  const [seats, setSeats] = useState(1);
  const [pickup, setPickup] = useState('');
  const [notes, setNotes] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const max = Math.max(1, Math.min(ride.availableSeats, ride.mode === 'bikepool' ? 1 : 4));

  const send = async () => {
    setBusy(true);
    setErr('');
    try {
      await ridesApi.requestSeat(ride.id, { seats, pickupPoint: pickup.trim() || undefined, notes: notes.trim() || undefined });
      onDone();
    } catch (e) {
      setErr(errorMessage(e));
    } finally {
      setBusy(false);
    }
  };

  return (
    <Modal open={open} onClose={onClose} title="Request a seat">
      <div className="space-y-5">
        <RouteLine from={ride.origin} to={ride.destination} fromTime={`${ride.date} · ${ride.departureTime}`} />
        {max > 1 && (
          <div className="flex items-center justify-between rounded-2xl border border-white/[0.08] p-4">
            <span className="text-sm font-semibold text-white">Seats</span>
            <span className="flex items-center gap-3">
              <button type="button" aria-label="Fewer seats" onClick={() => setSeats((s) => Math.max(1, s - 1))} disabled={seats <= 1} className="grid h-9 w-9 place-items-center rounded-full border border-white/15 text-white disabled:opacity-30">
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-6 text-center font-bold text-white">{seats}</span>
              <button type="button" aria-label="More seats" onClick={() => setSeats((s) => Math.min(max, s + 1))} disabled={seats >= max} className="grid h-9 w-9 place-items-center rounded-full border border-white/15 text-white disabled:opacity-30">
                <Plus className="h-4 w-4" />
              </button>
            </span>
          </div>
        )}
        <Field label="Where should the driver pick you up?" hint="Optional. A landmark helps, e.g. Metro pillar 1045.">
          <input value={pickup} onChange={(e) => setPickup(e.target.value)} maxLength={200} className={inputClass} placeholder={ride.meetingPoint} />
        </Field>
        <Field label="Note to the driver" hint="Optional">
          <textarea value={notes} onChange={(e) => setNotes(e.target.value)} maxLength={500} rows={3} className={inputClass} placeholder="Hi! I travel this route daily." />
        </Field>
        {!ride.isFree && (
          <div className="flex items-center justify-between rounded-2xl bg-white/[0.04] p-4 text-sm">
            <span className="text-slate-400">Cost share to pay the driver</span>
            <span className="font-bold text-white">{inr(ride.pricePerSeat * seats)}</span>
          </div>
        )}
        {err && <Notice tone="error">{err}</Notice>}
        <Button size="lg" className="w-full" onClick={send} isLoading={busy}>
          Send request
        </Button>
      </div>
    </Modal>
  );
}

function RateSheet({ open, ride, onClose, onDone }: { open: boolean; ride: RideDetails; onClose: () => void; onDone: () => void }) {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');

  const send = async () => {
    setBusy(true);
    setErr('');
    try {
      await ridesApi.feedback(ride.id, { rating, comment: comment.trim() || undefined });
      onDone();
    } catch (e) {
      setErr(errorMessage(e));
    } finally {
      setBusy(false);
    }
  };

  return (
    <Modal open={open} onClose={onClose} title={`Rate your ride with ${ride.driverName}`}>
      <div className="space-y-5">
        <div className="flex justify-center gap-2" role="radiogroup" aria-label="Rating">
          {[1, 2, 3, 4, 5].map((n) => (
            <button key={n} type="button" role="radio" aria-checked={rating === n} aria-label={`${n} star${n === 1 ? '' : 's'}`} onClick={() => setRating(n)}>
              <Star className={cn('h-9 w-9 transition', n <= rating ? 'fill-amber-400 text-amber-400' : 'text-slate-600')} />
            </button>
          ))}
        </div>
        <textarea value={comment} onChange={(e) => setComment(e.target.value)} maxLength={1000} rows={3} className={inputClass} placeholder="What went well? (optional)" />
        {err && <Notice tone="error">{err}</Notice>}
        <Button size="lg" className="w-full" disabled={rating === 0} isLoading={busy} onClick={send}>
          Submit rating
        </Button>
        {ride.userFeedback && <Stars value={ride.userFeedback.rating} />}
      </div>
    </Modal>
  );
}

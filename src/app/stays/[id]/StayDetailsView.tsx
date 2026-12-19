'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import {
  ArrowLeft,
  BadgeCheck,
  CalendarDays,
  Clock,
  HandCoins,
  Images,
  MapPin,
  MessageSquareText,
  Pencil,
  Share2,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Avatar } from '@/components/layout/AccountMenu';
import { EmptyState, Field, Modal, Notice, Skeleton, Spinner, Stars, inputClass, useToast } from '@/components/sw/ui';
import { Facts, Photo, RatingBadge } from '@/components/stays/kit';
import { RangeCalendar } from '@/components/stays/RangeCalendar';
import { useKyc } from '@/components/stays/Kyc';
import { Stepper } from '@/app/stays/StaysSearch';
import { useAuth } from '@/lib/sw/auth';
import { errorMessage } from '@/lib/sw/api';
import {
  amenity,
  fmtDate,
  fmtTime,
  homestayApi,
  inr,
  type Quote,
  type StayDetails,
} from '@/lib/sw/homestay';
import { cn } from '@/lib/utils';
import { track } from '@/lib/firebase';

export function StayDetailsView() {
  const { id } = useParams<{ id: string }>();
  const sp = useSearchParams();
  const router = useRouter();
  const toast = useToast();
  const { session } = useAuth();
  const { run } = useKyc();

  const [stay, setStay] = useState<StayDetails | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [checkIn, setCheckIn] = useState<string | null>(sp.get('checkIn'));
  const [checkOut, setCheckOut] = useState<string | null>(sp.get('checkOut'));
  const [guests, setGuests] = useState(Number(sp.get('guests')) || 1);
  const [message, setMessage] = useState('');
  const [quote, setQuote] = useState<Quote | null>(null);
  const [quoting, setQuoting] = useState(false);
  const [booking, setBooking] = useState(false);
  const [sheet, setSheet] = useState<null | 'book' | 'dates' | 'gallery'>(null);

  // Reload when the visitor signs in: the host sees their own controls, a confirmed guest the exact address.
  useEffect(() => {
    let live = true;
    setError(null);
    homestayApi
      .stay(id)
      .then((s) => {
        if (!live) return;
        setStay(s);
        setGuests((g) => Math.min(Math.max(1, g), s.maxGuests));
      })
      .catch((e) => live && setError(errorMessage(e)));
    return () => {
      live = false;
    };
  }, [id, session?.user.id]);

  useEffect(() => {
    if (!stay || !checkIn || !checkOut) {
      setQuote(null);
      return;
    }
    let live = true;
    setQuoting(true);
    homestayApi
      .quote(stay.id, checkIn, checkOut, guests)
      .then((q) => live && setQuote(q))
      .catch((e) => live && setQuote({ available: false, message: errorMessage(e), nights: 0, guests, pricePerNight: stay.pricePerNight, totalAmount: 0, paymentNote: '' }))
      .finally(() => live && setQuoting(false));
    return () => {
      live = false;
    };
  }, [stay, checkIn, checkOut, guests]);

  async function requestBooking() {
    if (!stay || !checkIn || !checkOut) {
      setSheet('dates');
      return;
    }
    setBooking(true);
    const res = await run(
      () => homestayApi.book({ stayId: stay.id, checkIn, checkOut, guests, messageToHost: message.trim() || undefined }),
      { loginReason: 'Sign in to send your booking request to the host.', actionLabel: 'book a stay' }
    );
    setBooking(false);
    if (res) {
      toast(res.message || 'Request sent! The host will reply soon.');
      track('homestay_booking_requested', { stay_type: stay.stayType, nights: res.data.nights, guests, value: res.data.totalAmount, currency: 'INR' });
      router.push(`/stays/booking/${res.data.id}?new=1`);
    }
  }

  async function share() {
    const url = window.location.href.split('?')[0];
    try {
      if (navigator.share) await navigator.share({ title: stay?.title, url });
      else {
        await navigator.clipboard.writeText(url);
        toast('Link copied');
      }
    } catch {
      /* cancelled */
    }
  }

  if (error) {
    return (
      <div className="container-x pt-10">
        <EmptyState
          icon={<MapPin className="h-7 w-7" />}
          title="This stay isn’t available"
          body={error}
          action={<Button href="/stays">Browse other stays</Button>}
        />
      </div>
    );
  }
  if (!stay) return <DetailsSkeleton />;

  const images = stay.images;
  const bookPanel = (
    <BookingPanel
      stay={stay}
      checkIn={checkIn}
      checkOut={checkOut}
      guests={guests}
      setGuests={setGuests}
      quote={quote}
      quoting={quoting}
      message={message}
      setMessage={setMessage}
      onDates={() => setSheet('dates')}
      onBook={requestBooking}
      booking={booking}
    />
  );

  return (
    <div className="container-x">
      {/* Top bar */}
      <div className="flex items-center justify-between gap-3">
        <Link href="/stays" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-400 hover:text-white">
          <ArrowLeft className="h-4 w-4" /> All stays
        </Link>
        <div className="flex gap-2">
          {stay.isOwnStay && (
            <Button href={`/stays/host/edit/${stay.id}`} variant="secondary" size="sm" leftIcon={<Pencil className="h-4 w-4" />}>
              Edit listing
            </Button>
          )}
          <Button variant="ghost" size="sm" onClick={share} leftIcon={<Share2 className="h-4 w-4" />}>
            Share
          </Button>
        </div>
      </div>

      <h1 className="mt-4 font-display text-2xl font-extrabold text-white sm:text-3xl lg:text-4xl">{stay.title}</h1>
      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-400">
        <RatingBadge stay={stay} />
        <span className="flex items-center gap-1">
          <MapPin className="h-4 w-4" aria-hidden="true" /> {stay.locationLabel}
        </span>
      </div>

      {/* Gallery */}
      <div className="relative mt-6 grid h-[260px] gap-2 overflow-hidden rounded-3xl sm:h-[380px] md:grid-cols-4 md:grid-rows-2 lg:h-[460px]">
        <button type="button" onClick={() => setSheet('gallery')} className="md:col-span-2 md:row-span-2" aria-label="Open photos">
          <Photo src={images[0]} alt={stay.title} className="h-full w-full transition-opacity hover:opacity-90" />
        </button>
        {[1, 2, 3, 4].map((i) => (
          <button key={i} type="button" onClick={() => setSheet('gallery')} className="hidden md:block" aria-label="Open photos">
            <Photo src={images[i]} alt="" className="h-full w-full transition-opacity hover:opacity-90" />
          </button>
        ))}
        {images.length > 1 && (
          <button
            type="button"
            onClick={() => setSheet('gallery')}
            className="on-dark absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-full bg-black/60 px-4 py-2 text-sm font-semibold text-white backdrop-blur hover:bg-black/75"
          >
            <Images className="h-4 w-4" /> {images.length} photos
          </button>
        )}
      </div>

      <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_380px]">
        <div className="min-w-0 space-y-10">
          {stay.isOwnStay && (
            <Notice tone="info">
              This is your listing. Guests see this page. Manage requests in your{' '}
              <Link href="/stays/host" className="font-semibold underline">
                hosting dashboard
              </Link>
              .
            </Notice>
          )}

          <Facts stay={stay} />

          {/* Host */}
          {stay.host && (
            <div className="flex items-center gap-4 rounded-3xl border border-white/[0.08] bg-ink-850 p-5">
              <Avatar name={stay.host.displayName} url={stay.host.avatarUrl} className="h-14 w-14 text-lg" />
              <div className="min-w-0 flex-1">
                <p className="font-display text-lg font-bold text-white">Hosted by {stay.host.displayName}</p>
                <p className="mt-0.5 flex flex-wrap items-center gap-x-3 text-sm text-slate-400">
                  <span className="inline-flex items-center gap-1 text-emerald-400">
                    <BadgeCheck className="h-4 w-4" /> ID verified
                  </span>
                  {stay.hostStaysCompleted > 0 && <span>{stay.hostStaysCompleted} stays hosted</span>}
                  {stay.host.memberSince && <span>Member since {new Date(stay.host.memberSince).getFullYear()}</span>}
                </p>
              </div>
            </div>
          )}

          {stay.description && (
            <Section title="About this stay">
              <p className="whitespace-pre-line leading-relaxed text-slate-300">{stay.description}</p>
            </Section>
          )}

          {stay.amenities.length > 0 && (
            <Section title="What this place offers">
              <ul className="grid gap-3 sm:grid-cols-2">
                {stay.amenities.map((a) => {
                  const m = amenity(a);
                  return (
                    <li key={a} className="flex items-center gap-3 text-slate-200">
                      <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/[0.05] text-lg" aria-hidden="true">
                        {m.emoji}
                      </span>
                      {m.label}
                    </li>
                  );
                })}
              </ul>
            </Section>
          )}

          <Section title="Good to know">
            <div className="grid gap-4 sm:grid-cols-3">
              <Info Icon={Clock} title="Check-in" body={`From ${fmtTime(stay.checkInTime)}`} />
              <Info Icon={Clock} title="Check-out" body={`By ${fmtTime(stay.checkOutTime)}`} />
              <Info Icon={HandCoins} title="Payment" body="Pay the host at check-in (cash/UPI)" />
            </div>
            {stay.houseRules && (
              <div className="mt-5 rounded-2xl border border-white/[0.08] p-5">
                <p className="text-sm font-bold text-white">House rules</p>
                <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-slate-400">{stay.houseRules}</p>
              </div>
            )}
          </Section>

          <Section title="Where you’ll be">
            <div className="overflow-hidden rounded-3xl border border-white/[0.08]">
              <iframe
                title="Map"
                loading="lazy"
                className="h-72 w-full"
                src={`https://www.openstreetmap.org/export/embed.html?bbox=${stay.longitude - 0.02},${stay.latitude - 0.012},${stay.longitude + 0.02},${stay.latitude + 0.012}&layer=mapnik${stay.isExactLocation ? `&marker=${stay.latitude},${stay.longitude}` : ''}`}
              />
            </div>
            <p className="mt-3 flex items-start gap-2 text-sm text-slate-400">
              <ShieldCheck className="mt-0.5 h-4 w-4 flex-shrink-0 text-emerald-400" />
              {stay.address
                ? stay.address
                : `${stay.locationLabel}. The exact address is shared once the host confirms your booking.`}
            </p>
          </Section>

          <Section
            title={
              stay.rating !== null ? (
                <span className="flex items-center gap-3">
                  <Stars value={stay.rating} size="md" /> {stay.rating.toFixed(1)} · {stay.ratingCount} review{stay.ratingCount === 1 ? '' : 's'}
                </span>
              ) : (
                'Reviews'
              )
            }
          >
            {stay.recentReviews.length === 0 ? (
              <p className="text-slate-400">No reviews yet. Be one of the first guests!</p>
            ) : (
              <ul className="grid gap-5 sm:grid-cols-2">
                {stay.recentReviews.map((r) => (
                  <li key={r.id} className="rounded-2xl border border-white/[0.08] p-5">
                    <div className="flex items-center gap-3">
                      <Avatar name={r.reviewer?.displayName} url={r.reviewer?.avatarUrl} className="h-10 w-10 text-xs" />
                      <div>
                        <p className="text-sm font-semibold text-white">{r.reviewer?.displayName ?? 'Guest'}</p>
                        <p className="text-xs text-slate-500">{new Date(r.createdAt).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}</p>
                      </div>
                      <span className="ml-auto">
                        <Stars value={r.rating} />
                      </span>
                    </div>
                    {r.comment && <p className="mt-3 text-sm leading-relaxed text-slate-300">{r.comment}</p>}
                  </li>
                ))}
              </ul>
            )}
          </Section>
        </div>

        {/* Desktop booking card */}
        <aside className="hidden lg:block">
          <div className="sticky top-28">{bookPanel}</div>
        </aside>
      </div>

      {/* Mobile booking bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-ink-950/95 px-5 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-xl lg:hidden">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-white">
              <span className="font-display text-lg font-bold">{inr(stay.pricePerNight)}</span> <span className="text-sm text-slate-400">night</span>
            </p>
            <button type="button" onClick={() => setSheet('dates')} className="text-sm font-semibold text-slate-300 underline underline-offset-4">
              {checkIn && checkOut ? `${fmtDate(checkIn)} – ${fmtDate(checkOut)}` : 'Add dates'}
            </button>
          </div>
          <Button onClick={() => (checkIn && checkOut ? setSheet('book') : setSheet('dates'))} disabled={stay.isOwnStay}>
            {checkIn && checkOut ? 'Review & request' : 'Check availability'}
          </Button>
        </div>
      </div>

      <Modal open={sheet === 'book'} onClose={() => setSheet(null)} title="Request to book" size="md">
        {bookPanel}
      </Modal>

      <Modal
        open={sheet === 'dates'}
        onClose={() => setSheet(null)}
        title="Select dates"
        description="Crossed-out nights are already booked"
        size="lg"
        footer={
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => {
                setCheckIn(null);
                setCheckOut(null);
              }}
              className="text-sm font-semibold text-slate-400 hover:text-white"
            >
              Clear
            </button>
            <Button onClick={() => setSheet(checkIn && checkOut && window.innerWidth < 1024 ? 'book' : null)} disabled={!checkOut}>
              Done
            </Button>
          </div>
        }
      >
        <RangeCalendar
          checkIn={checkIn}
          checkOut={checkOut}
          onChange={(a, b) => {
            setCheckIn(a);
            setCheckOut(b);
          }}
          unavailable={stay.unavailableDates}
          maxNights={stay.limits.maxNights}
          maxAdvanceDays={stay.limits.maxAdvanceDays}
        />
      </Modal>

      <Modal open={sheet === 'gallery'} onClose={() => setSheet(null)} title={stay.title} size="lg">
        <div className="space-y-3">
          {images.map((src, i) => (
            <Photo key={src + i} src={src} alt={`Photo ${i + 1}`} className="w-full rounded-2xl" />
          ))}
        </div>
      </Modal>
    </div>
  );
}

function BookingPanel({
  stay,
  checkIn,
  checkOut,
  guests,
  setGuests,
  quote,
  quoting,
  message,
  setMessage,
  onDates,
  onBook,
  booking,
}: {
  stay: StayDetails;
  checkIn: string | null;
  checkOut: string | null;
  guests: number;
  setGuests: (n: number) => void;
  quote: Quote | null;
  quoting: boolean;
  message: string;
  setMessage: (s: string) => void;
  onDates: () => void;
  onBook: () => void;
  booking: boolean;
}) {
  const ready = Boolean(checkIn && checkOut);
  return (
    <div className="rounded-3xl border border-white/10 bg-ink-850 p-6 shadow-[0_30px_60px_-40px_rgba(0,0,0,0.7)]">
      <p className="text-white">
        <span className="font-display text-2xl font-extrabold">{inr(stay.pricePerNight)}</span>{' '}
        <span className="text-slate-400">/ night</span>
      </p>

      <div className="mt-5 overflow-hidden rounded-2xl border border-white/10">
        <button type="button" onClick={onDates} className="grid w-full grid-cols-2 text-left hover:bg-white/[0.03]">
          <span className="border-r border-white/10 p-3">
            <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-500">Check-in</span>
            <span className={cn('text-sm font-semibold', checkIn ? 'text-white' : 'text-slate-500')}>
              {checkIn ? fmtDate(checkIn, { weekday: 'short', day: 'numeric', month: 'short' }) : 'Add date'}
            </span>
          </span>
          <span className="p-3">
            <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-500">Check-out</span>
            <span className={cn('text-sm font-semibold', checkOut ? 'text-white' : 'text-slate-500')}>
              {checkOut ? fmtDate(checkOut, { weekday: 'short', day: 'numeric', month: 'short' }) : 'Add date'}
            </span>
          </span>
        </button>
        <div className="border-t border-white/10 px-3">
          <Stepper label="Guests" hint={`Max ${stay.maxGuests}`} value={guests} min={1} max={stay.maxGuests} onChange={setGuests} />
        </div>
      </div>

      {ready && (
        <div className="mt-4">
          {quoting ? (
            <div className="flex items-center gap-2 py-3 text-sm text-slate-400">
              <Spinner className="h-4 w-4" /> Checking availability…
            </div>
          ) : quote ? (
            quote.available ? (
              <div className="space-y-2 py-1 text-sm">
                <div className="flex justify-between text-slate-300">
                  <span>
                    {inr(quote.pricePerNight)} × {quote.nights} night{quote.nights === 1 ? '' : 's'}
                  </span>
                  <span>{inr(quote.totalAmount)}</span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>Booking fee</span>
                  <span className="font-semibold text-emerald-400">₹0</span>
                </div>
                <div className="flex justify-between border-t border-white/10 pt-3 font-display text-base font-bold text-white">
                  <span>Total, paid at check-in</span>
                  <span>{inr(quote.totalAmount)}</span>
                </div>
              </div>
            ) : (
              <Notice tone="warn">{quote.message}</Notice>
            )
          ) : null}
        </div>
      )}

      {ready && quote?.available && !stay.isOwnStay && (
        <Field label="Message to host (optional)" htmlFor="msg" className="mt-4" hint="Say hi and share your plans: who’s coming and why.">
          <textarea
            id="msg"
            rows={3}
            maxLength={500}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className={cn(inputClass, 'resize-none text-sm')}
            placeholder="Hi! We’re a family of three visiting for a wedding…"
          />
        </Field>
      )}

      <Button
        size="lg"
        className="mt-5 w-full"
        onClick={ready ? onBook : onDates}
        isLoading={booking}
        disabled={stay.isOwnStay || booking || (ready && (quoting || !quote?.available))}
        leftIcon={ready ? <MessageSquareText className="h-5 w-5" /> : <CalendarDays className="h-5 w-5" />}
      >
        {stay.isOwnStay ? 'This is your stay' : ready ? 'Request to book' : 'Check availability'}
      </Button>
      <p className="mt-3 text-center text-xs text-slate-500">You won’t be charged. The host confirms first, then you pay them at check-in.</p>
      <ul className="mt-5 space-y-2 border-t border-white/[0.08] pt-5 text-xs text-slate-400">
        <li className="flex items-center gap-2">
          <BadgeCheck className="h-4 w-4 text-emerald-400" /> Host and guests are ID verified
        </li>
        <li className="flex items-center gap-2">
          <Users className="h-4 w-4 text-emerald-400" /> Chat or call the host in the SharingWala app
        </li>
      </ul>
    </div>
  );
}

function Section({ title, children }: { title: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="border-t border-white/[0.08] pt-10 first:border-0 first:pt-0">
      <h2 className="mb-5 font-display text-xl font-bold text-white">{title}</h2>
      {children}
    </section>
  );
}

function Info({ Icon, title, body }: { Icon: typeof Clock; title: string; body: string }) {
  return (
    <div className="rounded-2xl bg-white/[0.04] p-4">
      <Icon className="h-5 w-5 text-brand-gold-400" aria-hidden="true" />
      <p className="mt-2 text-sm font-bold text-white">{title}</p>
      <p className="text-sm text-slate-400">{body}</p>
    </div>
  );
}

function DetailsSkeleton() {
  return (
    <div className="container-x">
      <Skeleton className="h-4 w-24" />
      <Skeleton className="mt-5 h-9 w-2/3" />
      <Skeleton className="mt-3 h-4 w-1/3" />
      <Skeleton className="mt-6 h-[260px] rounded-3xl sm:h-[420px]" />
      <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_380px]">
        <div className="space-y-4">
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-40 w-full" />
        </div>
        <Skeleton className="hidden h-96 lg:block" />
      </div>
    </div>
  );
}

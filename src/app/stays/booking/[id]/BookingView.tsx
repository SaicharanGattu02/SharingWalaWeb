'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import {
  ArrowLeft,
  Ban,
  CalendarDays,
  Check,
  CheckCircle2,
  DoorOpen,
  HandCoins,
  MapPin,
  MessageCircle,
  PartyPopper,
  Phone,
  Smartphone,
  Star,
  Users,
  X,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Avatar } from '@/components/layout/AccountMenu';
import { EmptyState, Field, Modal, Notice, Skeleton, inputClass, useToast } from '@/components/sw/ui';
import { Photo, StatusPill } from '@/components/stays/kit';
import { SignedIn } from '@/components/stays/Gate';
import { useKyc } from '@/components/stays/Kyc';
import { errorMessage } from '@/lib/sw/api';
import { fmtRange, fmtTime, homestayApi, inr, type Booking } from '@/lib/sw/homestay';
import { cn } from '@/lib/utils';
import { PushPrompt } from '@/components/stays/PushPrompt';
import { chatApi } from '@/lib/sw/chat';

export function BookingView() {
  return (
    <SignedIn title="Sign in to view this booking" body="Bookings are private to the guest and the host.">
      <Details />
    </SignedIn>
  );
}

const STEPS = [
  { key: 'PENDING', label: 'Requested' },
  { key: 'CONFIRMED', label: 'Confirmed' },
  { key: 'CHECKED_IN', label: 'Checked in' },
  { key: 'COMPLETED', label: 'Completed' },
] as const;

type Dialog = null | { kind: 'reject' | 'cancel' } | { kind: 'review' } | { kind: 'confirm'; action: 'accept' | 'check-in' | 'complete' };

function Details() {
  const { id } = useParams<{ id: string }>();
  const sp = useSearchParams();
  const toast = useToast();
  const router = useRouter();
  const { run } = useKyc();
  const [b, setB] = useState<Booking | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [dialog, setDialog] = useState<Dialog>(null);
  const [reason, setReason] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [busy, setBusy] = useState(false);

  const load = useCallback(() => {
    homestayApi
      .booking(id)
      .then(setB)
      .catch((e) => setError(errorMessage(e)));
  }, [id]);
  useEffect(load, [load]);

  async function act(action: 'accept' | 'reject' | 'cancel' | 'check-in' | 'complete', why?: string) {
    setBusy(true);
    const res = await run(() => homestayApi.act(id, action, why));
    setBusy(false);
    if (res) {
      setB(res.data);
      setDialog(null);
      setReason('');
      toast(res.message || 'Done');
    }
  }

  async function sendReview() {
    setBusy(true);
    const res = await run(() => homestayApi.review(id, rating, comment.trim()));
    setBusy(false);
    if (res) {
      setDialog(null);
      toast('Thanks for your review!');
      load();
    }
  }

  if (error)
    return (
      <div className="container-x">
        <EmptyState icon={<CalendarDays className="h-7 w-7" />} title="Booking not found" body={error} action={<Button href="/stays/trips">My trips</Button>} />
      </div>
    );
  if (!b)
    return (
      <div className="container-x max-w-4xl space-y-4">
        <Skeleton className="h-6 w-32" />
        <Skeleton className="h-40 rounded-3xl" />
        <Skeleton className="h-64 rounded-3xl" />
      </div>
    );

  const s = b.stay;
  const isHost = b.role === 'host';
  const peer = isHost ? b.guest : s?.host;
  const openChat = async () => {
    if (!peer?.id) return;
    try {
      const conv = await chatApi.direct(peer.id);
      router.push(`/messages/${encodeURIComponent(conv.id)}`);
    } catch (e) {
      toast(errorMessage(e));
    }
  };
  const stepIdx = STEPS.findIndex((x) => x.key === b.status);
  const ended = b.status === 'CANCELLED' || b.status === 'REJECTED';
  const a = b.actions;

  const headline: Record<Booking['status'], string> = isHost
    ? {
        PENDING: `${b.guest?.displayName ?? 'A guest'} wants to stay`,
        CONFIRMED: 'Booking confirmed',
        CHECKED_IN: 'Guest is staying',
        COMPLETED: 'Stay completed',
        CANCELLED: 'Booking cancelled',
        REJECTED: 'Request declined',
      }
    : {
        PENDING: 'Request sent to the host',
        CONFIRMED: 'You’re all set!',
        CHECKED_IN: 'Enjoy your stay',
        COMPLETED: 'Hope you had a great stay',
        CANCELLED: 'Booking cancelled',
        REJECTED: 'The host couldn’t host you',
      };

  const sub: Partial<Record<Booking['status'], string>> = isHost
    ? {
        PENDING: 'Accept to confirm these dates. Overlapping requests are declined automatically.',
        CONFIRMED: `Collect ${inr(b.totalAmount)} from the guest at check-in, then mark them checked in.`,
        CHECKED_IN: 'Mark the stay completed after the guest checks out.',
      }
    : {
        PENDING: 'Hosts usually reply within a few hours. You are not charged anything.',
        CONFIRMED: `Pay ${inr(b.totalAmount)} directly to the host at check-in.`,
        COMPLETED: a.canReview ? 'Share a quick review to help other guests.' : undefined,
      };

  return (
    <div className="container-x max-w-5xl">
      <Link href={isHost ? '/stays/host' : '/stays/trips'} className="inline-flex items-center gap-2 text-sm font-semibold text-slate-400 hover:text-white">
        <ArrowLeft className="h-4 w-4" /> {isHost ? 'Hosting' : 'My trips'}
      </Link>

      {sp.get('new') && b.status === 'PENDING' && (
        <Notice tone="success" className="mt-5 flex items-center gap-3">
          <PartyPopper className="h-5 w-5 flex-shrink-0" /> Request sent! We&apos;ve notified the host. You&apos;ll get an update in the SharingWala app.
        </Notice>
      )}
      {b.status === 'PENDING' && <PushPrompt role={isHost ? 'host' : 'guest'} className="mt-5" />}

      {/* Status hero */}
      <div className="mt-5 rounded-3xl border border-white/[0.08] bg-ink-850 p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-3">
          <StatusPill status={b.status} label={b.statusLabel} />
          <span className="text-xs text-slate-500">Booking #{b.id.slice(-6).toUpperCase()}</span>
        </div>
        <h1 className="mt-3 font-display text-2xl font-extrabold text-white sm:text-3xl">{headline[b.status]}</h1>
        {sub[b.status] && <p className="mt-2 text-slate-400">{sub[b.status]}</p>}
        {b.rejectedReason && <Notice tone="warn" className="mt-4">Host&apos;s note: {b.rejectedReason}</Notice>}
        {b.cancelReason && (
          <Notice tone="warn" className="mt-4">
            Cancelled by {b.cancelledBy === 'admin' ? 'SharingWala support' : b.cancelledBy === (isHost ? 'host' : 'guest') ? 'you' : b.cancelledBy}: {b.cancelReason}
          </Notice>
        )}

        {!ended && (
          <ol className="mt-8 grid grid-cols-4 gap-2">
            {STEPS.map((st, i) => {
              const done = i <= stepIdx;
              return (
                <li key={st.key} className="flex flex-col gap-2">
                  <span className={cn('h-1.5 rounded-full', done ? 'bg-brand-gold-500' : 'bg-white/10')} />
                  <span className={cn('flex items-center gap-1 text-xs font-semibold', done ? 'text-white' : 'text-slate-500')}>
                    {done && <Check className="h-3.5 w-3.5 text-brand-gold-400" />} {st.label}
                  </span>
                </li>
              );
            })}
          </ol>
        )}

        {/* Actions */}
        <div className="mt-8 flex flex-wrap gap-3">
          {a.canAccept && (
            <Button onClick={() => act('accept')} isLoading={busy} leftIcon={<CheckCircle2 className="h-4 w-4" />}>
              Accept request
            </Button>
          )}
          {a.canReject && (
            <Button variant="secondary" onClick={() => setDialog({ kind: 'reject' })} leftIcon={<X className="h-4 w-4" />}>
              Decline
            </Button>
          )}
          {a.canCheckIn && (
            <Button onClick={() => setDialog({ kind: 'confirm', action: 'check-in' })} leftIcon={<DoorOpen className="h-4 w-4" />}>
              Guest checked in
            </Button>
          )}
          {a.canComplete && (
            <Button onClick={() => setDialog({ kind: 'confirm', action: 'complete' })} leftIcon={<CheckCircle2 className="h-4 w-4" />}>
              Mark completed
            </Button>
          )}
          {a.canReview && (
            <Button onClick={() => setDialog({ kind: 'review' })} leftIcon={<Star className="h-4 w-4" />}>
              Write a review
            </Button>
          )}
          {a.canCall && peer?.phone && (
            <Button href={`tel:${peer.phone}`} variant="secondary" leftIcon={<Phone className="h-4 w-4" />}>
              Call {isHost ? 'guest' : 'host'}
            </Button>
          )}
          {a.canChat && peer?.id && (
            <Button onClick={openChat} variant="secondary" leftIcon={<MessageCircle className="h-4 w-4" />}>
              Message {isHost ? 'guest' : 'host'}
            </Button>
          )}
          {a.canCancel && (
            <Button variant="ghost" className="text-rose-400 hover:text-rose-300" onClick={() => setDialog({ kind: 'cancel' })} leftIcon={<Ban className="h-4 w-4" />}>
              Cancel booking
            </Button>
          )}
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        {/* Stay + trip */}
        <div className="rounded-3xl border border-white/[0.08] bg-ink-850 p-5 sm:p-6">
          {s && (
            <Link href={`/stays/${s.id}`} className="group flex gap-4">
              <Photo src={s.coverImage} alt={s.title} className="h-24 w-28 flex-shrink-0 rounded-2xl" />
              <div className="min-w-0">
                <p className="line-clamp-2 font-display text-lg font-bold text-white group-hover:text-brand-gold-400">{s.title}</p>
                <p className="mt-1 flex items-center gap-1 text-sm text-slate-400">
                  <MapPin className="h-3.5 w-3.5" /> {s.locationLabel}
                </p>
              </div>
            </Link>
          )}
          <dl className="mt-6 grid gap-4 border-t border-white/[0.08] pt-6 sm:grid-cols-2">
            <Row Icon={CalendarDays} label="Dates" value={fmtRange(b.checkIn, b.checkOut)} />
            <Row Icon={Users} label="Guests" value={`${b.guests} guest${b.guests === 1 ? '' : 's'} · ${b.nights} night${b.nights === 1 ? '' : 's'}`} />
            {s && <Row Icon={DoorOpen} label="Check-in / out" value={`After ${fmtTime(s.checkInTime)} · before ${fmtTime(s.checkOutTime)}`} />}
            {s?.address && <Row Icon={MapPin} label="Address" value={s.address} />}
          </dl>
          {s?.address && s.isExactLocation && (
            <Button
              href={`https://www.google.com/maps/dir/?api=1&destination=${s.latitude},${s.longitude}`}
              external
              variant="secondary"
              size="sm"
              className="mt-5"
              leftIcon={<MapPin className="h-4 w-4" />}
            >
              Get directions
            </Button>
          )}
          {b.messageToHost && (
            <div className="mt-6 rounded-2xl bg-white/[0.04] p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">{isHost ? 'Message from guest' : 'Your message'}</p>
              <p className="mt-1.5 whitespace-pre-line text-sm text-slate-300">{b.messageToHost}</p>
            </div>
          )}
          {b.review && (
            <div className="mt-6 rounded-2xl bg-white/[0.04] p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">{isHost ? 'Guest review' : 'Your review'}</p>
              <p className="mt-1.5 flex gap-0.5">
                {Array.from({ length: 5 }, (_, i) => (
                  <Star key={i} className={cn('h-4 w-4', i < b.review!.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-600')} />
                ))}
              </p>
              {b.review.comment && <p className="mt-2 text-sm text-slate-300">{b.review.comment}</p>}
            </div>
          )}
        </div>

        <div className="space-y-6">
          {/* Payment */}
          <div className="rounded-3xl border border-white/[0.08] bg-ink-850 p-5 sm:p-6">
            <p className="flex items-center gap-2 text-sm font-bold text-white">
              <HandCoins className="h-5 w-5 text-brand-gold-400" /> Payment
            </p>
            <div className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between text-slate-300">
                <span>
                  {inr(b.pricePerNight)} × {b.nights} night{b.nights === 1 ? '' : 's'}
                </span>
                <span>{inr(b.totalAmount)}</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Booking fee</span>
                <span className="text-emerald-400">₹0</span>
              </div>
              <div className="flex justify-between border-t border-white/10 pt-3 font-display text-lg font-bold text-white">
                <span>Total</span>
                <span>{inr(b.totalAmount)}</span>
              </div>
            </div>
            <p className="mt-3 text-xs text-slate-500">{b.paymentNote}</p>
          </div>

          {/* Person */}
          {peer && (
            <div className="rounded-3xl border border-white/[0.08] bg-ink-850 p-5 sm:p-6">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">{isHost ? 'Your guest' : 'Your host'}</p>
              <div className="mt-3 flex items-center gap-3">
                <Avatar name={peer.displayName} url={peer.avatarUrl} className="h-12 w-12 text-sm" />
                <div className="min-w-0">
                  <p className="truncate font-semibold text-white">{peer.displayName}</p>
                  {peer.phone ? (
                    <a href={`tel:${peer.phone}`} className="text-sm text-brand-gold-400 hover:underline">
                      {peer.phone}
                    </a>
                  ) : (
                    <p className="text-sm text-slate-500">{isHost ? 'ID verified guest' : 'Phone shared once confirmed'}</p>
                  )}
                </div>
              </div>
              <div className="mt-4 flex items-center gap-2 rounded-2xl bg-white/[0.04] p-3 text-xs text-slate-400">
                <Smartphone className="h-4 w-4 flex-shrink-0 text-brand-gold-400" />
                <span>
                  Calls and SOS are in the SharingWala app.{' '}
                  <Link href="/download" className="font-semibold text-brand-gold-400 hover:underline">
                    Get the app
                  </Link>
                </span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Dialogs */}
      <Modal
        open={dialog?.kind === 'reject' || dialog?.kind === 'cancel'}
        onClose={() => setDialog(null)}
        title={dialog?.kind === 'reject' ? 'Decline this request?' : 'Cancel this booking?'}
        description={
          dialog?.kind === 'reject'
            ? 'The guest will be notified. A short note helps them understand.'
            : isHost
              ? 'Cancelling a confirmed booking lets your guest down. Please tell them why.'
              : 'The host will be notified. This cannot be undone.'
        }
        size="sm"
        footer={
          <div className="flex justify-end gap-2">
            <Button variant="ghost" onClick={() => setDialog(null)}>
              Keep it
            </Button>
            <Button
              className="bg-rose-500 text-white hover:bg-rose-400"
              isLoading={busy}
              onClick={() => act(dialog?.kind === 'reject' ? 'reject' : 'cancel', reason.trim() || undefined)}
            >
              {dialog?.kind === 'reject' ? 'Decline' : 'Cancel booking'}
            </Button>
          </div>
        }
      >
        <Field label="Reason (optional)" htmlFor="why">
          <textarea
            id="why"
            rows={3}
            maxLength={300}
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            className={cn(inputClass, 'resize-none text-sm')}
            placeholder={dialog?.kind === 'reject' ? 'Sorry, those dates are not available…' : 'My plans changed…'}
          />
        </Field>
      </Modal>

      <Modal
        open={dialog?.kind === 'confirm'}
        onClose={() => setDialog(null)}
        title={dialog?.kind === 'confirm' && dialog.action === 'check-in' ? 'Has the guest checked in?' : 'Mark the stay as completed?'}
        description={
          dialog?.kind === 'confirm' && dialog.action === 'check-in'
            ? `Confirm once the guest has arrived and paid you ${inr(b.totalAmount)}.`
            : 'The guest will be asked to leave a review.'
        }
        size="sm"
        footer={
          <div className="flex justify-end gap-2">
            <Button variant="ghost" onClick={() => setDialog(null)}>
              Not yet
            </Button>
            <Button isLoading={busy} onClick={() => dialog?.kind === 'confirm' && act(dialog.action)}>
              Yes, confirm
            </Button>
          </div>
        }
      />

      <Modal
        open={dialog?.kind === 'review'}
        onClose={() => setDialog(null)}
        title="How was your stay?"
        description={s ? `At ${s.title}` : undefined}
        size="sm"
        footer={
          <Button className="w-full" isLoading={busy} onClick={sendReview}>
            Submit review
          </Button>
        }
      >
        <div className="flex justify-center gap-2 py-2" role="radiogroup" aria-label="Rating">
          {[1, 2, 3, 4, 5].map((n) => (
            <button key={n} type="button" role="radio" aria-checked={rating === n} aria-label={`${n} star${n === 1 ? '' : 's'}`} onClick={() => setRating(n)}>
              <Star className={cn('h-10 w-10 transition-transform hover:scale-110', n <= rating ? 'fill-amber-400 text-amber-400' : 'text-slate-600')} />
            </button>
          ))}
        </div>
        <p className="text-center text-sm font-semibold text-slate-300">{['', 'Poor', 'Fair', 'Good', 'Great', 'Excellent'][rating]}</p>
        <Field label="Tell others about it (optional)" htmlFor="rv" className="mt-5">
          <textarea
            id="rv"
            rows={4}
            maxLength={1000}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            className={cn(inputClass, 'resize-none text-sm')}
            placeholder="Clean rooms, warm host, great location…"
          />
        </Field>
      </Modal>
    </div>
  );
}

function Row({ Icon, label, value }: { Icon: typeof MapPin; label: string; value: string }) {
  return (
    <div className="flex gap-3">
      <Icon className="mt-0.5 h-5 w-5 flex-shrink-0 text-brand-gold-400" />
      <div>
        <dt className="text-xs font-bold uppercase tracking-wider text-slate-500">{label}</dt>
        <dd className="mt-0.5 text-sm font-medium text-slate-200">{value}</dd>
      </div>
    </div>
  );
}

'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { Check, CircleParking, Pause, Pencil, Play, Plus, Trash2, X } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { EmptyState, Modal, Skeleton, Tabs, inputClass, useToast } from '@/components/sw/ui';
import { PageTitle, SignedIn } from '@/components/stays/Gate';
import { Photo } from '@/components/stays/kit';
import { ParkingBookingRow, ParkingIcon, VehicleTags } from '@/components/parking/kit';
import { PushPrompt } from '@/components/stays/PushPrompt';
import { errorMessage } from '@/lib/sw/api';
import { inr } from '@/lib/sw/homestay';
import { parkingApi, type MySlot, type ParkingBooking } from '@/lib/sw/parking';
import { cn } from '@/lib/utils';

type Tab = 'REQUESTS' | 'BOOKINGS' | 'SPACES';

export function ParkingHostView() {
  return (
    <SignedIn title="Host parking" body="Sign in to list your parking space and manage requests." browse={{ href: '/parking', label: 'Find parking' }}>
      <Inner />
    </SignedIn>
  );
}

function Inner() {
  const toast = useToast();
  const [slots, setSlots] = useState<MySlot[] | null>(null);
  const [bookings, setBookings] = useState<ParkingBooking[] | null>(null);
  const [tab, setTab] = useState<Tab>('REQUESTS');
  const [dialog, setDialog] = useState<{ kind: 'reject'; b: ParkingBooking } | { kind: 'delete'; s: MySlot } | null>(null);
  const [reason, setReason] = useState('');
  const [busy, setBusy] = useState('');

  const load = useCallback(async () => {
    try {
      const mine = await parkingApi.mySlots();
      setSlots(mine);
      const pages = await Promise.all(mine.map((s) => parkingApi.slotBookings(s.id, 'all').catch(() => null)));
      setBookings(pages.flatMap((p) => p?.bookings ?? []).sort((a, b) => b.createdAt.localeCompare(a.createdAt)));
    } catch (e) {
      toast(errorMessage(e), 'error');
      setSlots((s) => s ?? []);
      setBookings((b) => b ?? []);
    }
  }, [toast]);

  useEffect(() => {
    void load();
  }, [load]);

  useEffect(() => {
    if (slots && slots.length === 0) setTab('SPACES');
  }, [slots]);

  const requests = (bookings ?? []).filter((b) => b.phase === 'pending');
  const current = (bookings ?? []).filter((b) => ['upcoming', 'active', 'ended'].includes(b.phase));

  const doAction = async (key: string, fn: () => Promise<unknown>, done: string) => {
    setBusy(key);
    try {
      await fn();
      toast(done);
      setDialog(null);
      await load();
    } catch (e) {
      toast(errorMessage(e), 'error');
    } finally {
      setBusy('');
    }
  };

  return (
    <div className="container-x max-w-5xl">
      <PageTitle eyebrow="Parking" title="Your parking spaces">
        <Button href="/parking/host/new" leftIcon={<Plus className="h-4 w-4" />}>
          List a space
        </Button>
      </PageTitle>

      <PushPrompt role="host" className="mt-6" />

      <div className="mt-8 grid grid-cols-3 gap-3">
        {[
          { label: 'Requests', value: requests.length, tone: requests.length > 0 },
          { label: 'Current', value: current.length },
          { label: 'Spaces', value: slots?.length ?? 0 },
        ].map((st) => (
          <div key={st.label} className={cn('rounded-3xl border p-4 sm:p-5', st.tone ? 'border-brand-gold-500/40 bg-brand-gold-500/[0.07]' : 'border-white/[0.08] bg-ink-850')}>
            <p className="font-display text-2xl font-extrabold text-white sm:text-3xl">{slots === null ? '–' : st.value}</p>
            <p className="mt-1 text-xs font-semibold text-slate-400 sm:text-sm">{st.label}</p>
          </div>
        ))}
      </div>

      <Tabs
        className="mt-8"
        value={tab}
        onChange={setTab}
        items={[
          { value: 'REQUESTS', label: 'Requests', count: requests.length || undefined },
          { value: 'BOOKINGS', label: 'Bookings' },
          { value: 'SPACES', label: 'My spaces' },
        ]}
      />

      <div className="mt-6 space-y-4">
        {slots === null || bookings === null ? (
          <>
            <Skeleton className="h-36" />
            <Skeleton className="h-36" />
          </>
        ) : tab === 'SPACES' ? (
          slots.length === 0 ? (
            <EmptyState
              icon={<CircleParking className="h-7 w-7" />}
              title="List your first parking space"
              body="Driveway, basement slot or open plot: set your price, approve each request and get paid directly."
              action={<Button href="/parking/host/new">List a space</Button>}
            />
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {slots.map((s) => (
                <div key={s.id} className="overflow-hidden rounded-3xl border border-white/[0.08] bg-ink-850">
                  <Link href={`/parking/${encodeURIComponent(s.id)}`} className="block">
                    <Photo src={s.images[0]} alt={s.title} className="aspect-[16/9] w-full" icon={<ParkingIcon />} />
                  </Link>
                  <div className="p-4">
                    <div className="flex items-start justify-between gap-3">
                      <p className="line-clamp-1 font-semibold text-white">{s.title}</p>
                      <span className={cn('flex-shrink-0 rounded-full px-2.5 py-1 text-[11px] font-bold', s.isAvailable ? 'bg-emerald-400/10 text-emerald-300' : 'bg-white/[0.06] text-slate-400')}>
                        {s.isAvailable ? 'Live' : 'Paused'}
                      </span>
                    </div>
                    <p className="mt-1 line-clamp-1 text-sm text-slate-400">{s.address}</p>
                    <div className="mt-3 flex items-center justify-between">
                      <VehicleTags types={s.vehicleTypes} />
                      <span className="font-display font-extrabold text-white">{inr(s.pricePerHour)}/hr</span>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2 border-t border-white/[0.06] pt-4">
                      <Button
                        size="sm"
                        variant="secondary"
                        isLoading={busy === `t${s.id}`}
                        leftIcon={s.isAvailable ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                        onClick={() => doAction(`t${s.id}`, () => parkingApi.updateSlot(s.id, { isAvailable: !s.isAvailable }), s.isAvailable ? 'Paused new bookings' : 'Your space is live')}
                      >
                        {s.isAvailable ? 'Pause' : 'Go live'}
                      </Button>
                      <Button size="sm" variant="ghost" href={`/parking/host/edit/${encodeURIComponent(s.id)}`} leftIcon={<Pencil className="h-4 w-4" />}>
                        Edit
                      </Button>
                      <Button size="sm" variant="ghost" className="text-rose-400 hover:text-rose-300" onClick={() => setDialog({ kind: 'delete', s })} leftIcon={<Trash2 className="h-4 w-4" />}>
                        Delete
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )
        ) : (tab === 'REQUESTS' ? requests : current).length === 0 ? (
          <EmptyState
            icon={<CircleParking className="h-7 w-7" />}
            title={tab === 'REQUESTS' ? 'No new requests' : 'No current bookings'}
            body={tab === 'REQUESTS' ? 'When someone requests your space, you’ll see it here.' : 'Confirmed and active bookings show up here.'}
          />
        ) : (
          (tab === 'REQUESTS' ? requests : current).map((b) => (
            <ParkingBookingRow key={b.id} b={b} asOwner>
              {b.canAccept && (
                <Button size="sm" isLoading={busy === `a${b.id}`} onClick={() => doAction(`a${b.id}`, () => parkingApi.accept(b.id), 'Booking accepted')} leftIcon={<Check className="h-4 w-4" />}>
                  Accept
                </Button>
              )}
              {b.canReject && (
                <Button size="sm" variant="ghost" onClick={() => (setReason(''), setDialog({ kind: 'reject', b }))} leftIcon={<X className="h-4 w-4" />}>
                  Decline
                </Button>
              )}
              {b.canManualVacate && b.phase !== 'pending' && (
                <Button size="sm" variant="secondary" isLoading={busy === `v${b.id}`} onClick={() => doAction(`v${b.id}`, () => parkingApi.vacate(b.id), 'Marked as vacated')}>
                  Mark vacated
                </Button>
              )}
            </ParkingBookingRow>
          ))
        )}
      </div>

      <Modal
        open={dialog?.kind === 'reject'}
        onClose={() => setDialog(null)}
        title="Decline this request?"
        footer={
          <div className="flex justify-end gap-2">
            <Button variant="ghost" onClick={() => setDialog(null)}>
              Back
            </Button>
            <Button
              isLoading={dialog?.kind === 'reject' && busy === `r${dialog.b.id}`}
              onClick={() => dialog?.kind === 'reject' && doAction(`r${dialog.b.id}`, () => parkingApi.reject(dialog.b.id, reason.trim() || undefined), 'Request declined')}
            >
              Decline
            </Button>
          </div>
        }
      >
        <textarea value={reason} onChange={(e) => setReason(e.target.value)} maxLength={300} rows={3} className={inputClass} placeholder="Reason (optional), e.g. Not available those hours" />
      </Modal>

      <Modal
        open={dialog?.kind === 'delete'}
        onClose={() => setDialog(null)}
        title="Delete this parking space?"
        description="It disappears from search. Spaces with current bookings can’t be deleted."
        footer={
          <div className="flex justify-end gap-2">
            <Button variant="ghost" onClick={() => setDialog(null)}>
              Keep it
            </Button>
            <Button
              className="bg-rose-500 text-white hover:bg-rose-400"
              isLoading={dialog?.kind === 'delete' && busy === `d${dialog.s.id}`}
              onClick={() => dialog?.kind === 'delete' && doAction(`d${dialog.s.id}`, () => parkingApi.deleteSlot(dialog.s.id), 'Parking space deleted')}
            >
              Delete
            </Button>
          </div>
        }
      />
    </div>
  );
}

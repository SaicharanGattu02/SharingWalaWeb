'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Ban, CircleParking, LogOut, MessageCircle, Navigation, Search } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { EmptyState, Modal, Skeleton, Tabs, useToast } from '@/components/sw/ui';
import { PageTitle, SignedIn } from '@/components/stays/Gate';
import { ParkingBookingRow } from '@/components/parking/kit';
import { errorMessage } from '@/lib/sw/api';
import { chatApi } from '@/lib/sw/chat';
import { parkingApi, type ParkingBooking } from '@/lib/sw/parking';

type Tab = 'CURRENT' | 'PAST';
const CURRENT = new Set(['pending', 'upcoming', 'active', 'ended']);

export function ParkingBookingsView() {
  return (
    <SignedIn title="Your parking" body="Sign in to see your parking requests and bookings." browse={{ href: '/parking', label: 'Find parking' }}>
      <Inner />
    </SignedIn>
  );
}

function Inner() {
  const router = useRouter();
  const toast = useToast();
  const [tab, setTab] = useState<Tab>('CURRENT');
  const [list, setList] = useState<ParkingBooking[] | null>(null);
  const [error, setError] = useState('');
  const [confirm, setConfirm] = useState<{ kind: 'cancel' | 'vacate'; b: ParkingBooking } | null>(null);
  const [busy, setBusy] = useState(false);

  const load = useCallback(() => {
    parkingApi
      .myBookings()
      .then((l) => (setList(l), setError('')))
      .catch((e) => (setError(errorMessage(e)), setList([])));
  }, []);
  useEffect(load, [load]);

  const current = (list ?? []).filter((b) => CURRENT.has(b.phase));
  const past = (list ?? []).filter((b) => !CURRENT.has(b.phase));
  const shown = list === null ? null : tab === 'CURRENT' ? current : past;

  const act = async () => {
    if (!confirm) return;
    setBusy(true);
    try {
      if (confirm.kind === 'cancel') await parkingApi.cancel(confirm.b.id);
      else await parkingApi.vacate(confirm.b.id);
      toast(confirm.kind === 'cancel' ? 'Booking cancelled' : 'Marked as left. Thanks!');
      setConfirm(null);
      load();
    } catch (e) {
      toast(errorMessage(e), 'error');
    } finally {
      setBusy(false);
    }
  };

  const message = async (ownerId: string) => {
    try {
      const conv = await chatApi.direct(ownerId);
      router.push(`/messages/${encodeURIComponent(conv.id)}`);
    } catch (e) {
      toast(errorMessage(e));
    }
  };

  return (
    <div className="container-x max-w-4xl">
      <PageTitle eyebrow="Parking" title="My parking">
        <Button href="/parking" variant="secondary" leftIcon={<Search className="h-4 w-4" />}>
          Find parking
        </Button>
      </PageTitle>

      <Tabs
        className="mt-8"
        value={tab}
        onChange={setTab}
        items={[
          { value: 'CURRENT', label: 'Current', count: current.length || undefined },
          { value: 'PAST', label: 'Past' },
        ]}
      />

      <div className="mt-6 space-y-4">
        {shown === null ? (
          <>
            <Skeleton className="h-36" />
            <Skeleton className="h-36" />
          </>
        ) : shown.length === 0 ? (
          <EmptyState
            icon={<CircleParking className="h-7 w-7" />}
            title={error ? 'Couldn’t load your parking' : tab === 'CURRENT' ? 'No current bookings' : 'No past bookings'}
            body={error || 'Find a verified parking space near where you’re going.'}
            action={!error && tab === 'CURRENT' ? <Button href="/parking">Find parking</Button> : undefined}
          />
        ) : (
          shown.map((b) => (
            <ParkingBookingRow key={b.id} b={b}>
              <Button size="sm" variant="secondary" href={`https://www.google.com/maps/dir/?api=1&destination=${b.latitude},${b.longitude}`} leftIcon={<Navigation className="h-4 w-4" />}>
                Directions
              </Button>
              <Button size="sm" variant="ghost" onClick={() => message(b.ownerId)} leftIcon={<MessageCircle className="h-4 w-4" />}>
                Message owner
              </Button>
              {b.canVacate && (
                <Button size="sm" onClick={() => setConfirm({ kind: 'vacate', b })} leftIcon={<LogOut className="h-4 w-4" />}>
                  I’ve left
                </Button>
              )}
              {b.canCancel && (
                <Button size="sm" variant="ghost" className="text-rose-400 hover:text-rose-300" onClick={() => setConfirm({ kind: 'cancel', b })} leftIcon={<Ban className="h-4 w-4" />}>
                  Cancel
                </Button>
              )}
            </ParkingBookingRow>
          ))
        )}
      </div>

      <Modal
        open={confirm !== null}
        onClose={() => setConfirm(null)}
        title={confirm?.kind === 'cancel' ? 'Cancel this booking?' : 'Have you left the parking space?'}
        description={
          confirm?.kind === 'cancel'
            ? 'The owner will be told. This can’t be undone.'
            : 'This frees the space for others and ends your booking now.'
        }
        footer={
          <div className="flex justify-end gap-2">
            <Button variant="ghost" onClick={() => setConfirm(null)}>
              Keep it
            </Button>
            <Button onClick={act} isLoading={busy}>
              {confirm?.kind === 'cancel' ? 'Cancel booking' : 'Yes, I’ve left'}
            </Button>
          </div>
        }
      />
    </div>
  );
}

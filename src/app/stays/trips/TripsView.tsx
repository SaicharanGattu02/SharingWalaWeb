'use client';

import React, { useEffect, useState } from 'react';
import { Luggage, Search } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { EmptyState, Skeleton, Tabs } from '@/components/sw/ui';
import { BookingRow } from '@/components/stays/kit';
import { PageTitle, SignedIn } from '@/components/stays/Gate';
import { errorMessage } from '@/lib/sw/api';
import { homestayApi, type Booking } from '@/lib/sw/homestay';
import { PushPrompt } from '@/components/stays/PushPrompt';

type Tab = 'UPCOMING' | 'PENDING' | 'PAST';

export function TripsView() {
  return (
    <SignedIn title="Your trips live here" body="Sign in to see your booking requests, confirmed stays and past trips.">
      <Trips />
    </SignedIn>
  );
}

function Trips() {
  const [tab, setTab] = useState<Tab>('UPCOMING');
  const [items, setItems] = useState<Booking[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(0);

  useEffect(() => {
    setItems(null);
    setError(null);
    homestayApi
      .myTrips(tab)
      .then((r) => setItems(r.data ?? []))
      .catch((e) => {
        setError(errorMessage(e));
        setItems([]);
      });
  }, [tab]);

  useEffect(() => {
    homestayApi
      .myTrips('PENDING')
      .then((r) => setPending(r.meta?.pagination?.total ?? r.data.length))
      .catch(() => {});
  }, []);

  const empty = {
    UPCOMING: { title: 'No upcoming stays', body: 'When a host confirms your request, your stay shows up here.' },
    PENDING: { title: 'No open requests', body: 'Requests waiting for the host’s reply appear here.' },
    PAST: { title: 'No past trips yet', body: 'Completed, cancelled and declined bookings are kept here.' },
  }[tab];

  return (
    <div className="container-x max-w-4xl">
      <PageTitle eyebrow="HomelyStay" title="My trips">
        <Button href="/stays" variant="secondary" leftIcon={<Search className="h-4 w-4" />}>
          Find a stay
        </Button>
      </PageTitle>

      <PushPrompt className="mt-6" />

      <Tabs
        className="mt-8"
        value={tab}
        onChange={setTab}
        items={[
          { value: 'UPCOMING', label: 'Upcoming' },
          { value: 'PENDING', label: 'Requests', count: pending },
          { value: 'PAST', label: 'Past' },
        ]}
      />

      <div className="mt-6 space-y-3">
        {error && <p className="text-sm text-rose-400">{error}</p>}
        {items === null
          ? Array.from({ length: 3 }, (_, i) => <Skeleton key={i} className="h-32 rounded-3xl" />)
          : items.map((b) => <BookingRow key={b.id} booking={b} />)}
        {items?.length === 0 && !error && (
          <EmptyState icon={<Luggage className="h-7 w-7" />} title={empty.title} body={empty.body} action={<Button href="/stays">Explore homestays</Button>} />
        )}
      </div>
    </div>
  );
}

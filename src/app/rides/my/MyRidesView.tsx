'use client';

import React, { useEffect, useState } from 'react';
import { Car, Search, Smartphone } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { EmptyState, Notice, Skeleton, Tabs } from '@/components/sw/ui';
import { RideCard } from '@/components/rides/kit';
import { PageTitle, SignedIn } from '@/components/stays/Gate';
import { errorMessage } from '@/lib/sw/api';
import { ridesApi, type Ride } from '@/lib/sw/rides';

type Tab = 'UPCOMING' | 'PAST';

export function MyRidesView() {
  return (
    <SignedIn title="Your rides" body="Sign in to see the seats you’ve requested and your ride history." browse={{ href: '/rides', label: 'Find a ride' }}>
      <Inner />
    </SignedIn>
  );
}

function Inner() {
  const [tab, setTab] = useState<Tab>('UPCOMING');
  const [data, setData] = useState<{ requested: Ride[]; history: Ride[] } | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    ridesApi
      .myRides()
      .then(setData)
      .catch((e) => (setError(errorMessage(e)), setData({ requested: [], history: [] })));
  }, []);

  const list = data ? (tab === 'UPCOMING' ? data.requested : data.history) : null;

  return (
    <div className="container-x max-w-4xl">
      <PageTitle eyebrow="Rides" title="My rides">
        <Button href="/rides" variant="secondary" leftIcon={<Search className="h-4 w-4" />}>
          Find a ride
        </Button>
      </PageTitle>

      <Notice tone="info" className="mt-6 flex items-center gap-3">
        <Smartphone className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
        <span>
          Rides you offer as a driver, live tracking and SOS are in the SharingWala app.
        </span>
      </Notice>

      <Tabs
        className="mt-6"
        value={tab}
        onChange={setTab}
        items={[
          { value: 'UPCOMING', label: 'Upcoming', count: data?.requested.length || undefined },
          { value: 'PAST', label: 'Past' },
        ]}
      />

      <div className="mt-6">
        {list === null ? (
          <div className="grid gap-4 md:grid-cols-2">
            <Skeleton className="h-52" />
            <Skeleton className="h-52" />
          </div>
        ) : list.length === 0 ? (
          <EmptyState
            icon={<Car className="h-7 w-7" />}
            title={error ? 'Couldn’t load your rides' : tab === 'UPCOMING' ? 'No upcoming rides' : 'No past rides yet'}
            body={error || (tab === 'UPCOMING' ? 'Find a ride on your route and request a seat.' : 'Completed and cancelled rides show up here.')}
            action={tab === 'UPCOMING' && !error ? <Button href="/rides">Find a ride</Button> : undefined}
          />
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {list.map((r) => (
              <RideCard key={`${r.id}-${r.bookingId ?? ''}`} ride={r} href={`/rides/${encodeURIComponent(r.id)}`} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

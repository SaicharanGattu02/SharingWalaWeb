'use client';

import { useEffect, useState } from 'react';
import type { MapPreview } from '@/lib/publicPlanner';
import Link from 'next/link';
import { ArrowUpRight, House, CircleParking, Car, Route } from 'lucide-react';
import { DestinationGallery } from '../trip/DestinationGallery';
import { formatINR } from '@/lib/utils';
import { HeroGlobe } from '../trip/Globe';
import { PushPrompt } from '@/components/stays/PushPrompt';
import { TripStart } from './TripStart';

type Preview = Pick<MapPreview, 'origin' | 'destinations'>;

export function HomeHero({ initial }: { initial: MapPreview | null }) {
  const [origin, setOrigin] = useState(initial?.origin.id ?? 'hyderabad');
  const [filters, setFilters] = useState('days=3&travelers=2&maxBudget=0');
  const [data, setData] = useState<Preview | null>(initial);
  const [error, setError] = useState(false);
  const query = 'origin=' + encodeURIComponent(origin) + '&' + filters;
  const url = '/trip-planner?' + query;

  useEffect(() => {
    setError(false);
    if (initial && initial.origin.id === origin && filters === 'days=3&travelers=2&maxBudget=0') {
      setData(initial);
      return;
    }
    setData(null);
    const ctrl = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const response = await fetch('/api/trip-planner?view=map&' + query, { signal: ctrl.signal });
        if (!response.ok) throw new Error();
        const result: Preview = await response.json();
        if (!ctrl.signal.aborted) setData(result);
      } catch {
        if (!ctrl.signal.aborted) setError(true);
      }
    }, 200);
    return () => { clearTimeout(timer); ctrl.abort(); };
  }, [initial, query, origin, filters]);
  return (
    <>
    <section aria-labelledby="hero-title" className="departure">
      <div className="container-x">
        <PushPrompt className="mb-5" />
        <div className="poster">
          <div className="intro anim-rise">
            <p className="eyebrow">SharingWala &nbsp; / &nbsp; India</p>
            <h1 id="hero-title">Where to <em>next?</em></h1>
            <p>Share a commute, book a place to stay or plan your whole trip.</p>
            <TripStart data={initial} origin={origin} setOrigin={setOrigin} setFilters={setFilters} />
            <nav aria-label="Travel services" className="service-grid">
              {[
                { href: '/rides', label: 'Find a ride', hint: 'Carpool or bikepool', Icon: Car },
                { href: '/stays', label: 'Find a stay', hint: 'Homes and rooms', Icon: House },
                { href: '/parking', label: 'Book parking', hint: 'Nearby spaces', Icon: CircleParking },
                { href: '/trip-planner', label: 'Plan a trip', hint: 'Budget and itinerary', Icon: Route },
              ].map(({href, label, hint, Icon}) => (
                <Link key={href} href={href}>
                  <span className="flex items-center justify-between"><Icon size={23}/><ArrowUpRight size={17}/></span>
                  <strong>{label}</strong>
                  <small>{hint}</small>
                </Link>
              ))}
            </nav>
          </div>
          <div className="print">
            <HeroGlobe origin={data?.origin} destinations={data?.destinations}
              onSelect={id => window.location.assign(url + '&to=' + encodeURIComponent(id))} />
            <div className="map-result" aria-live="polite">
              {data?.destinations.length ? (
                <>
                  <select aria-label="Choose a destination" value="" onChange={e => {
                    if (e.target.value) window.location.assign(url + '&to=' + encodeURIComponent(e.target.value));
                  }}>
                    <option value="" disabled>{data.destinations.length} destinations from {data.origin.name}</option>
                    {data.destinations.map(d => (
                      <option key={d.id} value={d.id}>
                        {d.name} - {formatINR(d.pricePerPerson)} per person{d.activeTripsCount ? ' - ' + d.activeTripsCount + ' live' : ''}
                      </option>
                    ))}
                  </select>
                  <Link href={url}>View all <ArrowUpRight size={16} aria-hidden /></Link>
                </>
              ) : data ? 'No matches. Try a higher budget.' : error ? <Link href={url}>Open planner to retry</Link> : 'Updating destinations...'}
            </div>
          </div>
        </div>

      </div>
    </section>
    {data && <DestinationGallery key={query} data={data} query={query} />}
    </>
  );
}

'use client';
import { useEffect, useState } from 'react';
import { ArrowRight, MapPin, CalendarDays, Users, Wallet } from 'lucide-react';
import Link from 'next/link';
import { formatINR } from '@/lib/utils';
import type { Summary } from '@/components/trip/DestinationGallery';

export function TripStart() {
  const [data, setData] = useState<Summary | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    fetch('/api/trip-planner?summary=1', { signal: controller.signal })
      .then(async (r) => {
        if (!r.ok) throw Error();
        const result: Summary = await r.json();
        if (!controller.signal.aborted) setData(result);
      })
      .catch(() => {
        if (!controller.signal.aborted) setFailed(true);
      });
    return () => controller.abort();
  }, []);
  return (
    <div id="plan" className="plan-start anim-rise">
      <div className="dock-title">
        <span>Budget trip planner</span>
        <Link href="/trip-planner">
          Explore all destinations <ArrowRight size={16} />
        </Link>
      </div>
      <form action="/trip-planner" method="get" className="trip-dock">
        <label>
          <MapPin />
          <span>Leaving from</span>
          <select name="origin" defaultValue="hyderabad">
            {(data?.origins.length ? data.origins : [{ id: 'hyderabad', name: 'Hyderabad' }]).map((o) => (
              <option key={o.id} value={o.id}>
                {o.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          <CalendarDays />
          <span>Duration</span>
          <select name="days" defaultValue="3">
            {Array.from({ length: 13 }, (_, i) => (
              <option key={i} value={i + 2}>
                {i + 2} days
              </option>
            ))}
          </select>
        </label>
        <label>
          <Users />
          <span>Group size</span>
          <select name="travelers" defaultValue="2">
            {Array.from({ length: 12 }, (_, i) => (
              <option key={i} value={i + 1}>
                {i + 1} {i ? 'travellers' : 'traveller'}
              </option>
            ))}
          </select>
        </label>
        <label>
          <Wallet />
          <span>Per person</span>
          <select name="maxBudget" defaultValue="0">
            {[0, 5000, 10000, 20000, 40000].map((n) => (
              <option key={n} value={n}>
                {n ? 'Up to ' + formatINR(n) : 'Any budget'}
              </option>
            ))}
          </select>
        </label>
        <button className="action" type="submit">
          Find trips <ArrowRight size={20} />
        </button>
      </form>
      {data && data.destinations.length > 0 && (
        <div className="quick">
          <small>3 days from {data.origin.name} · per person</small>
          {data.destinations.slice(0, 3).map((d) => (
            <Link key={d.id} href={'/trip-planner?to=' + encodeURIComponent(d.id)}>
              {d.name} <b>{formatINR(d.pricePerPerson)}</b> ↗
            </Link>
          ))}
        </div>
      )}
      {!data && !failed && <div aria-hidden className="quick skeleton" />}
      {failed && (
        <p className="mt-3 text-sm text-slate-300">
          Destination estimates are temporarily unavailable.{' '}
          <Link className="underline" href="/trip-planner">
            Open the planner to retry
          </Link>
        </p>
      )}
    </div>
  );
}

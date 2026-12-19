import type { MapPreview } from '@/lib/publicPlanner';
import { LocateOrigin } from '../trip/LocateOrigin';
import { ArrowRight, MapPin, CalendarDays, Users, Wallet } from 'lucide-react';
import Link from 'next/link';
import { formatINR } from '@/lib/utils';
export function TripStart({ data, origin, setOrigin, setFilters }: {
  data: MapPreview | null;
  origin: string;
  setOrigin: (city: string) => void;
  setFilters: (values: string) => void;
}) {
  return (
    <div id="plan" className="plan-start anim-rise">

      <LocateOrigin cities={data?.origins || []} value={origin} onChange={setOrigin} />
      <form action="/trip-planner" method="get" className="trip-dock" onChange={e => {
        const fields = new FormData(e.currentTarget);
        fields.delete('origin');
        const params = new URLSearchParams();
        fields.forEach((v, k) => params.set(k, String(v)));
        setFilters(params.toString());
      }}>
        <label>
          <MapPin />
          <span>Leaving from</span>
          <select name="origin" value={origin} onChange={e => setOrigin(e.target.value)}>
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
      {!data && (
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

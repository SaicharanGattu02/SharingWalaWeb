'use client';

import { useEffect, useRef, useState } from 'react';
import { LocateFixed } from 'lucide-react';
import { geoDistance } from 'd3-geo';
import type { PlannerResult } from '@/lib/tripPlanner';

type City = PlannerResult['origins'][number];

export function LocateOrigin({ cities, value, onChange }: {
  cities: City[];
  value: string;
  onChange: (city: string) => void;
}) {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [locatedCity, setLocatedCity] = useState('');
  const request = useRef(0);
  const change = useRef(onChange);
  useEffect(() => { change.current = onChange; }, [onChange]);
  useEffect(() => {
    if (value !== locatedCity) setMessage('');
    setBusy(false);
    return () => { request.current++; };
  }, [value]);

  function locate() {
    if (!navigator.geolocation) {
      setMessage('Location unavailable. Choose your city manually.');
      return;
    }
    const key = ++request.current;
    setBusy(true);
    setMessage('');
    navigator.geolocation.getCurrentPosition(({ coords }) => {
      if (key !== request.current) return;
      setBusy(false);
      const distance = (city: City) => geoDistance([coords.longitude, coords.latitude], [city.lon, city.lat]);
      const nearest = cities.reduce((best, city) => distance(city) < distance(best) ? city : best);
      setLocatedCity(nearest.id);
      change.current(nearest.id);
      setMessage('Nearest departure: ' + nearest.name + ' (' + Math.round(distance(nearest) * 6371) + ' km away)');
    }, error => {
      if (key !== request.current) return;
      setBusy(false);
      setMessage(error.code === 1 ? 'Location blocked. Allow it in site settings or select a city.' : 'Location unavailable. Choose a city instead.');
    }, { maximumAge: 300000, timeout: 10000 });
  }

  return <div className="flex flex-wrap items-center gap-x-3 text-sm">
    <button type="button" className="flex items-center gap-1.5 py-2 font-bold underline underline-offset-4"
      disabled={busy || !cities.length} onClick={locate}>
      <LocateFixed size={16} aria-hidden />{busy ? 'Locating...' : 'Use my location'}
    </button>
    <span role="status" className="text-xs">{message}</span>
  </div>;
}

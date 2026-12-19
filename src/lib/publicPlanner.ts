import { cache } from 'react';
import { SITE_CONFIG } from '@/lib/constants';
import { DEFAULT_QUERY, type PlannerQuery, type Destination, type PlannerResult } from '@/lib/tripPlanner';

export async function fetchPlanner(q: PlannerQuery): Promise<PlannerResult | null> {
  const upstream = new URLSearchParams({
    origin: q.origin,
    days: String(q.days),
    travelers: String(q.travelers),
    tier: q.tier,
    sort: q.sort,
  });
  if (q.vibe) upstream.set('vibe', q.vibe);
  if (q.q) upstream.set('q', q.q);
  if (q.maxBudget > 0) upstream.set('maxBudget', String(q.maxBudget));


  const res = await fetch(`${SITE_CONFIG.apiUrl}/stranger/globe?${upstream}`, {
    next: { revalidate: 600 },
    signal: AbortSignal.timeout(10000),
  });
  if (!res.ok) return null;
  const { data } = await res.json() as { data: PlannerResult };
  if (!data || !locationOk(data.origin) || !Array.isArray(data.origins) ||
      !data.origins.every(locationOk) || !Array.isArray(data.availableVibes) ||
      !Array.isArray(data.destinations) || !data.destinations.every(destinationOk)) return null;
  return data;
}

export function summaryOf(data: PlannerResult) {
  const origins = data.origins.map(({ id, name }) => ({ id, name }));
  const destinations = data.destinations
    .slice(0, 9)
    .map(({ id, name, pricePerPerson, vibe, distanceKm }) => ({
      id,
      name,
      pricePerPerson,
      vibe,
      distanceKm,
    }));

  return { origins, origin: { name: data.origin.name }, destinations };
}

export function mapPreview(data: PlannerResult) {
  const point = ({ id, name, lat, lon }: PlannerResult['origins'][number]) => ({ id, name, lat, lon });
  return {
    origin: point(data.origin),
    origins: data.origins.map(point),
    destinations: data.destinations.map(d => ({
      ...point(d), vibe: d.vibe, distanceKm: d.distanceKm, pricePerPerson: d.pricePerPerson,
      activeTripsCount: d.activeTripsCount || 0,
    })),
  };
}

export type MapPreview = ReturnType<typeof mapPreview>;

export const homePlanner = cache(async () => {
  try {
    const data = await fetchPlanner(DEFAULT_QUERY);
    return data;
  } catch {
    return null;
  }
});

export async function gallerySummary() {
  const planner = await homePlanner();
  const data = planner && summaryOf(planner);
  return data ? { origin: data.origin, destinations: data.destinations } : null;
}

// Explicit public fields only, including nested records.
export function publicPlanner(data: PlannerResult): PlannerResult {
  const { origin, totalCount, filteredCount, didYouMean } = data;
  const location = ({ id, name, lat, lon }: PlannerResult['origin'] | PlannerResult['origins'][number]) =>
    ({ id, name, lat, lon });
  return {
    origin: { ...location(origin), place: origin.place },
    origins: data.origins.map(location),
    totalCount, filteredCount,
    availableVibes: data.availableVibes.map(({ name, count }) => ({ name, count })),
    didYouMean: didYouMean && typeof didYouMean === 'object' ? { name: didYouMean.name } : didYouMean,
    destinations: data.destinations.map(d => ({
      ...location(d), region: d.region, days: d.days, vibe: d.vibe, place: d.place,
      emoji: d.emoji, rating: d.rating, seasonNote: d.seasonNote, tagline: d.tagline,
      distanceKm: d.distanceKm, pricePerPerson: d.pricePerPerson, groupOf2: d.groupOf2,
      stayPerNight: d.stayPerNight, budgetNote: d.budgetNote, bufferRatio: d.bufferRatio,
      budgetBreakdown: d.budgetBreakdown.map(({ label, amount, ratio }) => ({ label, amount, ratio })),
      howToGetThere: d.howToGetThere.map(({ mode, icon, detail, price, unit, hrs }) =>
        ({ mode, icon, detail, price, unit, hrs })),
      structuredPlan: d.structuredPlan.map(({ day, title, items }) => ({ day, title, items })),
      mustEat: d.mustEat, proTips: d.proTips, avoidThis: d.avoidThis, activeTripsCount: d.activeTripsCount,
    })),
  };
}

function locationOk(point: PlannerResult['origins'][number]) {
  return (
    point &&
    typeof point.name === 'string' &&
    typeof point.id === 'string' &&
    Number.isFinite(point.lat) &&
    Math.abs(point.lat) <= 90 &&
    Number.isFinite(point.lon) &&
    Math.abs(point.lon) <= 180
  );
}
function destinationOk(d: Destination) {
  const price = (n: number) => Number.isFinite(n) && n >= 0;
  return (
    locationOk(d) &&
    price(d.pricePerPerson) &&
    price(d.distanceKm) &&
    price(d.stayPerNight) &&
    Number.isInteger(d.days) &&
    d.days >= 2 &&
    d.days <= 14 &&
    (d.bufferRatio === undefined || price(d.bufferRatio)) &&
    Array.isArray(d.budgetBreakdown) &&
    d.budgetBreakdown.every((c) => typeof c?.label === 'string' && price(c.amount)) &&
    Array.isArray(d.howToGetThere) &&
    d.howToGetThere.every((t) => typeof t?.mode === 'string' && price(t.price)) &&
    Array.isArray(d.structuredPlan) &&
    d.structuredPlan.every(
      (x) =>
        typeof x?.title === 'string' && Array.isArray(x.items) && x.items.every((i) => typeof i === 'string'),
    ) &&
    [d.mustEat, d.proTips, d.avoidThis].every(
      (a) => Array.isArray(a) && a.every((i) => typeof i === 'string'),
    )
  );
}

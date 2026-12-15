import { NextResponse } from 'next/server';
import { SITE_CONFIG } from '@/lib/constants';
import { logger } from '@/lib/logger';
import { parseQuery, type PlannerQuery, type Destination, type PlannerResult } from '@/lib/tripPlanner';

/**
 * Trip planner proxy → SharingWala API GET /stranger/globe.
 * Only validated parameters are forwarded, and responses are cached for
 * 10 minutes per distinct query, so the website adds little load to the API.
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q: PlannerQuery = parseQuery((k) => searchParams.get(k));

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

  try {
    const res = await fetch(`${SITE_CONFIG.apiUrl}/stranger/globe?${upstream}`, {
      next: { revalidate: 600 },
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) {
      logger.warn('Trip planner API returned an error', { status: res.status });
      return NextResponse.json(
        { error: 'Trip ideas are unavailable right now. Please try again shortly.' },
        { status: 502 },
      );
    }
    const json = await res.json();
    const data: PlannerResult = json?.data;
    if (
      !data ||
      !locationOk(data.origin) ||
      !Array.isArray(data.origins) ||
      !data.origins.every(locationOk) ||
      !Array.isArray(data.availableVibes) ||
      !Array.isArray(data.destinations) ||
      !data.destinations.every(destinationOk)
    ) {
      return NextResponse.json(
        { error: 'Trip ideas are unavailable right now. Please try again shortly.' },
        { status: 502 },
      );
    }
    if (searchParams.get('summary') === '1') {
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
      return NextResponse.json(
        { origins, origin: { name: data.origin.name }, destinations },
        { headers: { 'Cache-Control': 'public, max-age=60, s-maxage=600' } },
      );
    }
    // Public planner clients do not need private identifiers or host metadata.
    const destinations = data.destinations.map((d) => {
      const { liveTripId, liveHostName, ...publicData } = d as Destination & {
        liveTripId?: string;
        liveHostName?: string;
      };
      return publicData;
    });
    return NextResponse.json(
      { ...data, destinations },
      {
        headers: { 'Cache-Control': 'public, s-maxage=600, stale-while-revalidate=1200' },
      },
    );
  } catch (error) {
    logger.warn('Trip planner API unreachable', {
      reason: error instanceof Error ? error.message : 'unknown',
    });
    return NextResponse.json(
      { error: 'We could not reach our trip service. Check your connection and try again.' },
      { status: 504 },
    );
  }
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

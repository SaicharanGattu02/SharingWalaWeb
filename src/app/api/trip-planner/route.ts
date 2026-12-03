import { NextResponse } from 'next/server';
import { SITE_CONFIG } from '@/lib/constants';
import { logger } from '@/lib/logger';
import { parseQuery, type PlannerQuery } from '@/lib/tripPlanner';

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
      return NextResponse.json({ error: 'Trip ideas are unavailable right now. Please try again shortly.' }, { status: 502 });
    }
    const json = await res.json();
    const data = json?.data;
    if (!data || !Array.isArray(data.destinations)) {
      return NextResponse.json({ error: 'Trip ideas are unavailable right now. Please try again shortly.' }, { status: 502 });
    }
    return NextResponse.json(data, {
      headers: { 'Cache-Control': 'public, s-maxage=600, stale-while-revalidate=1200' },
    });
  } catch (error) {
    logger.warn('Trip planner API unreachable', { reason: error instanceof Error ? error.message : 'unknown' });
    return NextResponse.json(
      { error: 'We could not reach our trip service. Check your connection and try again.' },
      { status: 504 }
    );
  }
}

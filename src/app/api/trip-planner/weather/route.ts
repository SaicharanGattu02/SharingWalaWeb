import { NextResponse } from 'next/server';
import { SITE_CONFIG } from '@/lib/constants';
import { logger } from '@/lib/logger';

/** Weather for a destination → SharingWala API GET /stranger/globe/weather (cached 30 min). */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const lat = Number(searchParams.get('lat'));
  const lon = Number(searchParams.get('lon'));
  if (!searchParams.get('lat')?.trim() || !searchParams.get('lon')?.trim() || !Number.isFinite(lat) || !Number.isFinite(lon) || Math.abs(lat) > 90 || Math.abs(lon) > 180) {
    return NextResponse.json({ error: 'Invalid location.' }, { status: 400 });
  }

  // Round so nearby requests share one cache entry.
  const params = new URLSearchParams({ lat: lat.toFixed(2), lon: lon.toFixed(2) });
  try {
    const res = await fetch(`${SITE_CONFIG.apiUrl}/stranger/globe/weather?${params}`, {
      next: { revalidate: 1800 },
      signal: AbortSignal.timeout(8000),
    });
    const json = await res.json().catch(() => null);
    if (!res.ok || !json?.data?.now || !Number.isFinite(json.data.now.temp) ||
        !Array.isArray(json.data.days) ||
        !json.data.days.every((day: {date:string;min:number;max:number}) =>
          typeof day?.date === 'string' && Number.isFinite(day.min) && Number.isFinite(day.max))) {
      return NextResponse.json({ error: 'Weather unavailable.' }, { status: 502 });
    }
    return NextResponse.json(json.data, {
      headers: { 'Cache-Control': 'public, s-maxage=1800, stale-while-revalidate=3600' },
    });
  } catch (error) {
    logger.warn('Weather API unreachable', { reason: error instanceof Error ? error.message : 'unknown' });
    return NextResponse.json({ error: 'Weather unavailable.' }, { status: 504 });
  }
}

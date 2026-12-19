import { NextResponse } from 'next/server';
import { parseQuery } from '@/lib/tripPlanner';
import { mapPreview, fetchPlanner, publicPlanner, summaryOf } from '@/lib/publicPlanner';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  try {
    const data = await fetchPlanner(parseQuery(k => searchParams.get(k)));
    if (!data) return NextResponse.json({ error: 'Trip ideas are unavailable right now.' }, { status: 502 });
    if (searchParams.get('view') === 'map') {
      const { origin, destinations } = mapPreview(data);
      return NextResponse.json({ origin, destinations }, { headers: { 'Cache-Control': 'public, max-age=60' } });
    }
    const summary = searchParams.get('summary') === '1';
    return NextResponse.json(summary ? summaryOf(data) : publicPlanner(data), {
      headers: { 'Cache-Control': summary ? 'public, max-age=60, s-maxage=600' : 'public, s-maxage=600, stale-while-revalidate=1200' },
    });
  } catch {
    return NextResponse.json({ error: 'We could not reach our trip service. Please retry.' }, { status: 504 });
  }
}

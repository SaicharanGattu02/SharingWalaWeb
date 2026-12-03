import { SITE_CONFIG } from './constants';
import { logger } from './logger';

/** Real, aggregate platform numbers from GET /public/stats (no personal data). */
export interface PublicStats {
  verifiedDrivers: number;
  ridesShared: number;
  seatsBooked: number;
  activeCommunities: number;
  members: number;
  updatedAt: string;
}

/**
 * Server-side only. Cached by Next.js for 10 minutes. Returns null when the
 * API is unreachable or has no data, so pages simply hide the numbers
 * instead of showing zeros or anything made up.
 */
export async function getPublicStats(): Promise<PublicStats | null> {
  try {
    const res = await fetch(`${SITE_CONFIG.apiUrl}/public/stats`, {
      next: { revalidate: 600 },
      signal: AbortSignal.timeout(6000),
    });
    if (!res.ok) return null;
    const json = await res.json();
    const data = json?.data;
    if (!data || data.available === false) return null;
    return data as PublicStats;
  } catch (error) {
    logger.warn('Public stats unavailable', { reason: error instanceof Error ? error.message : 'unknown' });
    return null;
  }
}

/** "1234" → "1,234"; big numbers → "12.4K". */
export function formatCount(n: number): string {
  if (n >= 100_000) return `${(n / 1000).toFixed(0)}K`;
  if (n >= 10_000) return `${(n / 1000).toFixed(1)}K`;
  return new Intl.NumberFormat('en-IN').format(n);
}

/**
 * Minimum value each number must reach before it is shown publicly. Small
 * early-stage numbers undersell the product, so the stats stay hidden until
 * they look credible. Raise or lower these as the platform grows.
 */
export const STATS_MINIMUMS: Record<keyof Omit<PublicStats, 'updatedAt'>, number> = {
  members: 1000,
  verifiedDrivers: 100,
  ridesShared: 500,
  seatsBooked: 1000,
  activeCommunities: 10,
};

/** At least this many numbers must pass their minimum, or nothing is shown. */
export const STATS_MIN_ITEMS = 3;

export type ShowcaseStat = { key: keyof typeof STATS_MINIMUMS; label: string; value: number };

/**
 * The stats worth showing on the website, or an empty list when the API has
 * no data or the numbers are still too small.
 */
export function showcaseStats(stats: PublicStats | null, labels: Partial<Record<ShowcaseStat['key'], string>>): ShowcaseStat[] {
  if (!stats) return [];
  const items = (Object.keys(labels) as ShowcaseStat['key'][])
    .map((key) => ({ key, label: labels[key] as string, value: Number(stats[key]) }))
    .filter((s) => Number.isFinite(s.value) && s.value >= STATS_MINIMUMS[s.key]);
  return items.length >= STATS_MIN_ITEMS ? items : [];
}

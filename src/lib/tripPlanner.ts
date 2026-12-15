/**
 * Trip planner: types and parameter rules shared by the website's API proxy
 * (app/api/trip-planner) and the planner page. The data itself comes from the
 * SharingWala API (GET /stranger/globe), the same source the mobile app uses.
 */

export const STAY_TIERS = [
  { id: 'hostel', label: 'Hostel' },
  { id: 'budget', label: 'Budget' },
  { id: 'mid', label: 'Mid-range' },
  { id: 'luxury', label: 'Luxury' },
] as const;
export type StayTier = (typeof STAY_TIERS)[number]['id'];

export const SORTS = [
  { id: 'best_match', label: 'Best match' },
  { id: 'cheapest', label: 'Cheapest' },
  { id: 'closest', label: 'Closest' },
  { id: 'top_rated', label: 'Top rated' },
  { id: 'live_first', label: 'Live trips first' },
] as const;
export type SortId = (typeof SORTS)[number]['id'];

export interface PlannerQuery {
  origin: string;
  days: number;
  travelers: number;
  tier: StayTier;
  sort: SortId;
  vibe: string;
  q: string;
  maxBudget: number; // 0 = no limit
}

export const DEFAULT_QUERY: PlannerQuery = {
  origin: 'hyderabad',
  days: 3,
  travelers: 2,
  tier: 'budget',
  sort: 'best_match',
  vibe: '',
  q: '',
  maxBudget: 0,
};

const clampInt = (v: unknown, min: number, max: number, fallback: number) => {
  if (v === null || v === undefined || v === '') return fallback;
  const n = Math.round(Number(v));
  return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : fallback;
};
const cleanText = (v: unknown, max: number) =>
  typeof v === 'string' ? v.replace(/[^a-zA-Z0-9\s&'.,À-ɏऀ-ൿ-]/g, '').trim().slice(0, max) : '';

/** Validates untrusted input (URL params) into a safe query. */
export function parseQuery(get: (key: string) => string | null): PlannerQuery {
  const tier = get('tier');
  const sort = get('sort');
  const origin = cleanText(get('origin'), 40).toLowerCase();
  return {
    origin: /^[a-z][a-z\s-]*$/.test(origin) ? origin : DEFAULT_QUERY.origin,
    days: clampInt(get('days'), 2, 14, DEFAULT_QUERY.days),
    travelers: clampInt(get('travelers'), 1, 12, DEFAULT_QUERY.travelers),
    tier: STAY_TIERS.some((t) => t.id === tier) ? (tier as StayTier) : DEFAULT_QUERY.tier,
    sort: SORTS.some((s) => s.id === sort) ? (sort as SortId) : DEFAULT_QUERY.sort,
    vibe: cleanText(get('vibe'), 40),
    q: cleanText(get('q'), 60),
    maxBudget: clampInt(get('maxBudget'), 0, 1_000_000, 0),
  };
}

/** Query string for the planner (only non-default values, so links stay short). */
export function toSearchParams(q: PlannerQuery, extra: Record<string, string | undefined> = {}) {
  const p = new URLSearchParams();
  (Object.keys(q) as (keyof PlannerQuery)[]).forEach((k) => {
    if (q[k] !== DEFAULT_QUERY[k] && q[k] !== '' && q[k] !== 0) p.set(k, String(q[k]));
  });
  Object.entries(extra).forEach(([k, v]) => v && p.set(k, v));
  return p;
}

export interface TransportOption {
  mode: string;
  icon: string;
  detail: string;
  price: number;
  unit: string;
  hrs: number;
}

export interface BudgetItem {
  label: string;
  amount: number;
  ratio: number;
}

export interface Destination {
  id: string;
  name: string;
  region: string;
  lat: number;
  lon: number;
  days: number;
  vibe: string;
  place: string;
  emoji: string;
  rating: number;
  seasonNote: string;
  tagline?: string;
  distanceKm: number;
  pricePerPerson: number;
  groupOf2: number;
  stayPerNight: number;
  budgetNote: string;
  bufferRatio?:number;
  budgetBreakdown: BudgetItem[];
  howToGetThere: TransportOption[];
  structuredPlan: { day: number; title: string; items: string[] }[];
  mustEat: string[];
  proTips: string[];
  avoidThis: string[];
  activeTripsCount: number;
}

export interface PlannerResult {
  origin: { id: string; name: string; lat: number; lon: number; place: string };
  origins: { id: string; name: string; lat: number; lon: number }[];
  totalCount: number;
  filteredCount: number;
  availableVibes: { name: string; count: number }[];
  didYouMean: { name: string } | string | null;
  destinations: Destination[];
}

export interface Weather {
  now: { temp: number; wind: number; humidity: number; symbol: string };
  days: { date: string; min: number; max: number; rain: number; symbol: string }[];
  source: string;
}

/** Splits "🚆 Hyderabad → Goa" into its leading emoji and the text. */
export function splitEmoji(item: string): { emoji: string; text: string } {
  const space = item.indexOf(' ');
  const first = space > 0 ? item.slice(0, space) : '';
  // A leading token with no letters or digits is an icon (emoji), e.g. "🚆 Hyderabad → Goa".
  if (first && first.length <= 4 && !/[a-zA-Z0-9]/.test(first) && first.charCodeAt(0) > 0x2000) {
    return { emoji: first, text: item.slice(space + 1) };
  }
  return { emoji: '', text: item };
}

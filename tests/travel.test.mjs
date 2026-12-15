import { test } from 'node:test';
import assert from 'node:assert/strict';
import { blankDraft, restoreDraft, estimate, dayLabel } from '../src/lib/budget.ts';
import { activeFestival, parseFestival, palette } from '../src/lib/festival.ts';
import { parseQuery } from '../src/lib/tripPlanner.ts';

const catalog = {
  days: 3,
  pricePerPerson: 7072,
  stayPerNight: 550,
  budgetBreakdown: ['Travel', 'Stay', 'Food', 'Local transport', 'Activities', 'Buffer (5%)'].map(
    (label, i) => ({ label, amount: [2080, 1100, 1950, 450, 1155, 337][i] }),
  ),
  howToGetThere: [
    { mode: 'Train', price: 2080 },
    { mode: 'Flight', price: 6720 },
  ],
  structuredPlan: [{ day: 1, title: 'Arrival', items: ['First stop'] }],
};
test('original server totals, nightly stay and group size remain consistent', () => {
  const defaultPlan = estimate(catalog, blankDraft(0));
  assert.equal(defaultPlan.pricePerPerson, 7072);
  assert.equal(defaultPlan.stayPerNight, 550);
  assert.equal(defaultPlan.structuredPlan.length, 3);
  const edited = estimate(catalog, {
    ...blankDraft(0),
    transport: 'Flight',
    overrides: { Stay: 400, Food: 300, Activities: 0 },
  });
  assert.equal(edited.pricePerPerson, Math.round((6720 + 800 + 900 + 450) * 1.05));
  assert.equal(
    edited.budgetBreakdown.reduce((n, x) => n + x.amount, 0),
    edited.pricePerPerson,
  );
  assert.equal(catalog.budgetBreakdown[0].amount, 2080);
});
test('honours custom buffer, zero prices, invalid drafts and date boundaries', () => {
  const draft = restoreDraft(
    JSON.stringify({
      overrides: { Stay: -4, Food: 0, Travel: 2000000 },
      days: { 2: 'Museum\nDinner' },
      start: 'bad',
    }),
    12000,
  );
  assert.deepEqual(draft.overrides, { Food: 0 });
  assert.equal(draft.start, '');
  assert.equal(draft.limit, 12000);
  const edited = estimate({ ...catalog, bufferRatio: 0 }, draft);
  assert.equal(edited.pricePerPerson, 2080 + 1100 + 450 + 1155);
  assert.deepEqual(edited.structuredPlan[1].items, ['Museum', 'Dinner']);
  assert.match(dayLabel('2028-02-28', 2), /29/);
});
test('planner URL validates range and accepted tiers', () => {
  const vals = new URLSearchParams('tier=invalid&days=99&travelers=-1&maxBudget=-10');
  const q = parseQuery((k) => vals.get(k));
  assert.deepEqual([q.tier, q.days, q.travelers, q.maxBudget], ['budget', 14, 1, 0]);
});
const campaign = {
  enabled: true,
  motif: 'christmas',
  brand: '#095641',
  secondary: '#A71D37',
  accent: '#FFD278',
  greeting: 'Merry Christmas',
  startsAt: '2026-12-24T18:30:00Z',
  endsAt: '2026-12-25T18:30:00Z',
};
test('festival schedule is inclusive at start, exclusive at end and honours disable', () => {
  assert.equal(parseFestival(campaign), campaign);
  assert.equal(activeFestival(campaign, Date.parse('2026-12-25T00:00:00+05:30')), campaign);
  assert.equal(activeFestival(campaign, Date.parse(campaign.endsAt)), null);
  assert.equal(parseFestival({ ...campaign, enabled: false }), null);
  assert.notDeepEqual(palette(campaign), palette(null));
});
test('rejects unknown themes, unsafe colours and invalid dates', () => {
  for (const change of [
    { motif: 'constructor' },
    { brand: 'red;' },
    { accent: '#111111' },
    { endsAt: 'bad' },
  ])
    assert.equal(parseFestival({ ...campaign, ...change }), null);
});
test('suggested travel follows the chosen mode, without replacing edited days', () => {
  const base = {
    ...catalog,
    name: 'Goa',
    distanceKm: 520,
    howToGetThere: [{ mode: 'Bus', price: 1000, icon: 'Bus' }],
    structuredPlan: [
      { day: 1, title: 'Arrive', items: ['Train Hyderabad → Goa'] },
      { day: 3, title: 'Home', items: ['Train Return to Hyderabad'] },
    ],
  };
  const draft = { ...blankDraft(0), transport: 'Bus', days: { 3: 'Own ride home' } };
  const trip = estimate(base, draft);
  assert.match(trip.structuredPlan[0].items[0], /Bus/);
  assert.deepEqual(trip.structuredPlan[2].items, ['Own ride home']);
});

import type { Destination } from './tripPlanner';

export const expenseLabels = ['Travel', 'Stay', 'Food', 'Local transport', 'Activities'] as const;
export type Expense = (typeof expenseLabels)[number];
export type Draft = {
  overrides: Partial<Record<Expense, number>>;
  transport: string;
  limit: number;
  start: string;
  days: Record<number, string>;
};
export function blankDraft(limit: number): Draft {
  return { overrides: {}, transport: '', limit, start: '', days: {} };
}
export function restoreDraft(raw: string, limit: number) {
  const input = JSON.parse(raw);
  const draft = blankDraft(limit);
  const valid = (x: unknown) => typeof x === 'number' && Number.isSafeInteger(x) && x >= 0 && x <= 1000000;
  if (valid(input.limit)) draft.limit = input.limit;
  if (typeof input.transport === 'string') draft.transport = input.transport.slice(0, 100);
  if (
    typeof input.start === 'string' &&
    /^\d{4}-\d\d-\d\d$/.test(input.start) &&
    Number.isFinite(Date.parse(input.start))
  )
    draft.start = input.start;
  for (const label of expenseLabels)
    if (valid(input.overrides?.[label])) draft.overrides[label] = input.overrides[label];
  for (let day = 1; day <= 14; day++)
    if (typeof input.days?.[day] === 'string') draft.days[day] = input.days[day].slice(0, 1800);
  return draft;
}

export function dayLabel(start: string, day: number) {
  if (!start) return 'Day ' + day;
  const date = new Date(start + 'T00:00:00Z');
  date.setUTCDate(date.getUTCDate() + day - 1);
  return new Intl.DateTimeFormat('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    timeZone: 'UTC',
  }).format(date);
}

// Backend categories are whole-trip, per-person amounts. Keep original room
// sharing and travel pricing until a matching override has been entered.
export function estimate(base: Destination, draft: Draft) {
  const option = base.howToGetThere.find((t) => t.mode === draft.transport);
  const line = (label: Expense) => base.budgetBreakdown.find((x) => x.label === label)?.amount ?? 0;
  const costs = expenseLabels.map((label) => {
    const fallback = label === 'Travel' && option ? option.price : line(label);
    const multiplier = label === 'Stay' ? base.days - 1 : label === 'Food' ? base.days : 1;
    return {
      label,
      amount: draft.overrides[label] === undefined ? fallback : draft.overrides[label]! * multiplier,
    };
  });
  const subtotal = costs.reduce((s, c) => s + c.amount, 0);
  const originalBuffer = base.budgetBreakdown.find((x) => /^buffer/i.test(x.label));
  const originalSubtotal = base.pricePerPerson - (originalBuffer?.amount ?? 0);
  const rate =
    base.bufferRatio ??
    (originalBuffer ? Number(originalBuffer.label.match(/([0-9.]+)%/)?.[1] ?? 5) / 100 : 0);
  const buffer =
    subtotal === originalSubtotal && originalBuffer ? originalBuffer.amount : Math.round(subtotal * rate);
  const pricePerPerson = subtotal + buffer;
  const budgetBreakdown = [
    ...costs,
    { label: 'Buffer (' + Number((rate * 100).toFixed(2)) + '%)', amount: buffer },
  ].map((c) => ({ ...c, ratio: pricePerPerson ? c.amount / pricePerPerson : 0 }));
  const structuredPlan = Array.from({ length: base.days }, (_, i) => {
    const day = i + 1;
    const original = base.structuredPlan.find((x) => x.day === day);
    const items = suggestedItems(base, draft, day);
    return { day, title: original?.title || 'Free time', items };
  });
  return {
    ...base,
    structuredPlan,
    pricePerPerson,
    budgetBreakdown,
    stayPerNight: Math.round(costs[1].amount / (base.days - 1)),
  };
}

export function suggestedItems(base: Destination, draft: Draft, day: number) {
  const edited = draft.days[day];
  if (edited !== undefined)
    return edited
      .split('\n')
      .map((x) => x.trim())
      .filter(Boolean);
  const items = base.structuredPlan.find((d) => d.day === day)?.items ?? [];
  const option = base.howToGetThere.find((t) => t.mode === draft.transport);
  if (!option) return items;
  return items.map((text, i) => {
    if (day === 1 && i === 0 && text.includes('→')) {
      const start = text.slice(text.indexOf(' ') + 1, text.indexOf('→')).trim();
      return (
        option.icon + ' ' + start + ' → ' + base.name + ' (~' + base.distanceKm + ' km · ' + option.mode + ')'
      );
    }
    if (day === base.days && text.includes('Return to '))
      return option.icon + ' ' + text.slice(text.indexOf('Return to ')) + ' · ' + option.mode;
    return text;
  });
}

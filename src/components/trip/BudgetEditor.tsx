'use client';
import React, { useState, useEffect } from 'react';
import { Download, PencilLine, RotateCcw, Wallet } from 'lucide-react';
import { formatINR } from '@/lib/utils';
import {
  blankDraft,
  restoreDraft,
  estimate,
  dayLabel,
  expenseLabels,
  type Draft,
  type Expense,
} from '@/lib/budget';
import type { Destination } from '@/lib/tripPlanner';

export function useBudget(base: Destination, storageKey: string, limit: number) {
  const [draft, set] = useState(() => blankDraft(limit));
  const [saved, setSaved] = useState('');
  useEffect(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) {
        set(restoreDraft(raw, limit));
        setSaved('Draft restored on this device');
      }
    } catch {
      setSaved('Local storage unavailable. Download to keep a copy.');
    }
  }, [storageKey, limit]);
  const update = (next: Draft) => {
    set(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
      setSaved('Saved on this device');
    } catch {
      setSaved('Could not save locally. Download to keep a copy.');
    }
  };
  const reset = () => {
    if (!window.confirm('Remove your expense changes and itinerary for this trip?')) return;
    set(blankDraft(limit));
    try {
      localStorage.removeItem(storageKey);
      setSaved('Original estimates restored');
    } catch {
      setSaved('Reset for this visit only');
    }
  };
  const trip = estimate(base, draft);
  return { base, trip, draft, update, saved, reset };
}
type Plan = ReturnType<typeof useBudget>;
function download(plan: Plan, origin: string, count: number) {
  const { trip, draft } = plan;
  const mode =
    draft.transport ||
    trip.howToGetThere.find((t) => t.price === trip.budgetBreakdown[0].amount)?.mode ||
    'Custom fare';
  const lines = [
    'SharingWala | ' + origin + ' to ' + trip.name,
    trip.days + ' days · ' + count + ' traveller(s)',
    draft.start,
    mode,
    'Estimated group cost ' + formatINR(trip.pricePerPerson * count),
    'Estimated per person ' + formatINR(trip.pricePerPerson),
    draft.limit ? 'Target per person ' + formatINR(draft.limit) : '',
    '',
    ...trip.budgetBreakdown.map((c) => c.label + '  ' + formatINR(c.amount)),
    ...trip.structuredPlan.flatMap((day) => [
      '',
      dayLabel(draft.start, day.day) + ' • ' + day.title,
      ...day.items.map((item) => '– ' + item),
    ]),
    '',
    'Estimates only. Confirm availability and prices before booking.',
  ];
  const url = URL.createObjectURL(new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = 'SharingWala-' + trip.id + '.txt';
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

const captions: Record<Expense, string> = {
  Travel: 'Return fare',
  Stay: 'Stay / night',
  Food: 'Food / day',
  'Local transport': 'Local travel',
  Activities: 'Activities',
};
export function BudgetEditor({ plan, origin, count }: { plan: Plan; origin: string; count: number }) {
  const { base, draft, trip, update, saved, reset } = plan;
  const costs = base.budgetBreakdown;
  const remaining = draft.limit - trip.pricePerPerson;
  const amount = (value: string) => Math.min(1000000, Math.max(0, Math.round(Number(value) || 0)));
  const selected =
    draft.transport ||
    (!('Travel' in draft.overrides)
      ? base.howToGetThere.find((t) => t.price === costs.find((x) => x.label === 'Travel')?.amount)?.mode
      : '');
  return (
    <section className="budget-studio" aria-labelledby="workspace">
      <div className="studio-title">
        <Wallet size={19} />
        <h3 id="workspace">Make it your trip</h3>
      </div>
      <p>
        Estimates in rupees per person. Edit any cost to see your new total. Empty fields use the original
        estimate.
      </p>
      <div className="expense-grid">
        <label className="wide">
          Return transport
          <select
            value={selected ?? ''}
            onChange={(e) => {
              const overrides = { ...draft.overrides };
              delete overrides.Travel;
              update({ ...draft, transport: e.target.value, overrides });
            }}
          >
            <option value="">{'Travel' in draft.overrides ? 'Custom fare' : 'Recommended fare'}</option>
            {base.howToGetThere.map((t) => (
              <option key={t.mode} value={t.mode}>
                {t.mode} · {formatINR(t.price)}
              </option>
            ))}
          </select>
        </label>
        <label>
          Start date
          <input
            type="date"
            min="2000-01-01"
            max="2100-12-31"
            value={draft.start}
            onChange={(e) => update({ ...draft, start: e.target.value })}
          />
        </label>
        {expenseLabels.map((label) => {
          const divider = label === 'Stay' ? base.days - 1 : label === 'Food' ? base.days : 1;
          const fallback =
            label === 'Travel'
              ? trip.budgetBreakdown[0].amount
              : Math.round((costs.find((c) => c.label === label)?.amount ?? 0) / divider);
          return (
            <label key={label}>
              {captions[label]}
              <input
                type="number"
                inputMode="numeric"
                min={0}
                max={1000000}
                placeholder={String(fallback)}
                value={draft.overrides[label] ?? ''}
                onChange={(e) => {
                  const overrides = { ...draft.overrides };
                  if (e.target.value === '') delete overrides[label];
                  else overrides[label] = amount(e.target.value);
                  update({ ...draft, overrides, transport: label === 'Travel' ? '' : draft.transport });
                }}
              />
            </label>
          );
        })}
        <label>
          Budget target
          <input
            type="number"
            min="0"
            max="1000000"
            inputMode="numeric"
            value={draft.limit || ''}
            placeholder="Optional"
            onChange={(e) => update({ ...draft, limit: amount(e.target.value) })}
          />
        </label>
      </div>
      <div className="estimate" role="status">
        <div>
          <small>Per person</small>
          <strong>{formatINR(trip.pricePerPerson)}</strong>
        </div>
        <div>
          <small>Group of {count}</small>
          <strong>{formatINR(trip.pricePerPerson * count)}</strong>
        </div>
        {draft.limit > 0 && (
          <span>
            {remaining === 0
              ? 'On target'
              : formatINR(Math.abs(remaining)) + (remaining < 0 ? ' over target' : ' left per person')}
          </span>
        )}
      </div>
      <div className="studio-buttons">
        <button onClick={() => download(plan, origin, count)}>
          <Download size={16} />
          Download plan
        </button>
        <a href="#itinerary">
          <PencilLine size={16} />
          Edit itinerary
        </a>
        <button onClick={reset}>
          <RotateCcw size={15} />
          Reset
        </button>
      </div>
      <p role="status">{saved || 'Edits stay in this browser. Download to share them.'}</p>
    </section>
  );
}

export function DayEditor({ plan, day }: { plan: Plan; day: number }) {
  const { draft, update } = plan;
  const original = plan.trip.structuredPlan.find((d) => d.day === day)?.items.join('\n') ?? '';
  return (
    <details className="day-editor">
      <summary>Edit day {day}</summary>
      <label>
        One activity per line
        <textarea
          rows={5}
          maxLength={1800}
          value={draft.days[day] ?? original}
          onChange={(e) => update({ ...draft, days: { ...draft.days, [day]: e.target.value } })}
        />
      </label>
      <button
        onClick={() => {
          const days = { ...draft.days };
          delete days[day];
          update({ ...draft, days });
        }}
      >
        Restore this day
      </button>
    </details>
  );
}

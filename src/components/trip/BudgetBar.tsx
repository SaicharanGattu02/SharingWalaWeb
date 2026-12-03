'use client';

import React, { useState } from 'react';
import type { BudgetItem } from '@/lib/tripPlanner';
import { cn, formatINR } from '@/lib/utils';

/*
 * Budget breakdown as a tall segmented bar (one whole split into parts).
 * Categorical colours in fixed order, validated for colour-vision deficiency
 * on the dark card surface (#10141B). Colour follows the category, never its
 * rank. Text never wears the data colour; the legend lists every amount and
 * share, so it doubles as the table view.
 */
const SERIES = ['#338ced', '#e76624', '#00a888', '#d28e05', '#e24d8b', '#0aac23'];
const ORDER = ['Travel', 'Stay', 'Food', 'Local transport', 'Activities'];

/** Fixed slot per category ("Buffer (5%)" etc. take the last slot). */
function colorFor(label: string) {
  const i = ORDER.findIndex((o) => label.toLowerCase().startsWith(o.toLowerCase()));
  return SERIES[i >= 0 ? i : SERIES.length - 1];
}

const pct = (r: number) => `${Math.round(r * 100)}%`;

export function BudgetBar({ items, total }: { items: BudgetItem[]; total: number }) {
  const [active, setActive] = useState<string | null>(null);
  const parts = items.filter((i) => i.amount > 0);
  const sum = parts.reduce((s, i) => s + i.amount, 0) || 1;
  const current = parts.find((p) => p.label === active);

  return (
    <figure className="m-0">
      <figcaption className="sr-only">Budget per person: {formatINR(total)}, split by category</figcaption>

      <div className="relative">
        <div className="flex h-7 w-full gap-[2px]" role="group" aria-label="Budget breakdown">
          {parts.map((p) => {
            const share = p.amount / sum;
            return (
              <button
                key={p.label}
                type="button"
                aria-label={`${p.label}: ${formatINR(p.amount)}, ${pct(share)} of the budget`}
                onMouseEnter={() => setActive(p.label)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(p.label)}
                onBlur={() => setActive(null)}
                className={cn(
                  'relative flex min-w-[6px] items-center overflow-visible rounded px-2 text-left text-[11px] font-semibold text-[#07090D] transition-opacity duration-150 focus-visible:outline-offset-2',
                  active && active !== p.label && 'opacity-40'
                )}
                style={{ flexGrow: p.amount, flexBasis: 0, backgroundColor: colorFor(p.label) }}
              >
                {/* Share printed only when the block is wide enough for it. */}
                {share >= 0.1 && <span aria-hidden="true">{pct(share)}</span>}
              </button>
            );
          })}
        </div>

        {/* Hover / focus tooltip */}
        <div
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute -top-2 left-1/2 z-10 -translate-x-1/2 -translate-y-full rounded-lg border border-white/10 bg-ink-800 px-3 py-2 text-xs shadow-card-hover transition-opacity duration-150',
            current ? 'opacity-100' : 'opacity-0'
          )}
        >
          {current && (
            <span className="flex items-center gap-2 whitespace-nowrap">
              <span className="h-2.5 w-2.5 rounded-sm" style={{ backgroundColor: colorFor(current.label) }} />
              <span className="text-slate-300">{current.label}</span>
              <span className="font-semibold text-white">{formatINR(current.amount)}</span>
              <span className="text-slate-500">{pct(current.amount / sum)}</span>
            </span>
          )}
        </div>
      </div>

      {/* Legend + values (the table view) */}
      <ul className="mt-4 grid grid-cols-1 gap-y-2">
        {parts.map((p) => (
          <li
            key={p.label}
            onMouseEnter={() => setActive(p.label)}
            onMouseLeave={() => setActive(null)}
            className={cn(
              'flex items-center gap-2.5 text-sm transition-opacity duration-150',
              active && active !== p.label && 'opacity-50'
            )}
          >
            <span className="h-2.5 w-2.5 flex-shrink-0 rounded-sm" style={{ backgroundColor: colorFor(p.label) }} aria-hidden="true" />
            <span className="flex-1 text-slate-300">{p.label}</span>
            <span className="tabular-nums font-semibold text-white">{formatINR(p.amount)}</span>
            <span className="w-10 text-right tabular-nums text-xs text-slate-500">{pct(p.amount / sum)}</span>
          </li>
        ))}
      </ul>
    </figure>
  );
}

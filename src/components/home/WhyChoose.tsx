import React from 'react';
import { Check, Minus, X } from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { Reveal } from '@/components/motion/Reveal';
import { cn } from '@/lib/utils';

type Mark = 'yes' | 'no' | 'partial';

/**
 * Qualitative comparison of commuting options. No competitor names or
 * prices: just how each option generally works.
 */
const ROWS: { label: string; values: [Mark, Mark, Mark]; note?: string }[] = [
  { label: 'Pay only a share of fuel', values: ['yes', 'no', 'partial'] },
  { label: 'Drivers verified before they can host', values: ['yes', 'partial', 'no'] },
  { label: 'Phone number kept private', values: ['yes', 'partial', 'no'] },
  { label: 'Shake-to-open SOS with live location', values: ['yes', 'no', 'no'] },
  { label: 'Women-only ride option', values: ['yes', 'no', 'no'] },
  { label: 'No surge pricing', values: ['yes', 'no', 'partial'] },
];

const COLUMNS = ['SharingWala', 'Solo cab', 'Informal groups'];

function Cell({ mark, highlight }: { mark: Mark; highlight?: boolean }) {
  const label = mark === 'yes' ? 'Yes' : mark === 'no' ? 'No' : 'Sometimes';
  return (
    <span className="flex justify-center">
      <span
        className={cn(
          'grid h-7 w-7 place-items-center rounded-full',
          mark === 'yes' && (highlight ? 'bg-brand-gold-500 text-ink-950' : 'bg-white/10 text-white'),
          mark === 'no' && 'text-slate-600',
          mark === 'partial' && 'text-slate-400'
        )}
      >
        {mark === 'yes' ? (
          <Check className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
        ) : mark === 'no' ? (
          <X className="h-4 w-4" aria-hidden="true" />
        ) : (
          <Minus className="h-4 w-4" aria-hidden="true" />
        )}
        <span className="sr-only">{label}</span>
      </span>
    </span>
  );
}

export function WhyChoose() {
  return (
    <section aria-labelledby="why-title" className="section relative">
      <div className="container-x">
        <SectionHeading
          id="why-title"
          eyebrow="Why SharingWala"
          title="The commute you already make, made better"
          description="Cheaper than riding alone, and far safer than coordinating with strangers in an open chat group."
        />

        <Reveal>
          <div className="mx-auto max-w-4xl overflow-hidden rounded-3xl border border-white/[0.08] bg-ink-850 shadow-card">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-left">
                <caption className="sr-only">How SharingWala compares with riding a cab alone or informal ride groups</caption>
                <thead>
                  <tr className="border-b border-white/[0.07]">
                    <th scope="col" className="p-5 text-sm font-medium text-slate-500 sm:p-6">
                      What you get
                    </th>
                    {COLUMNS.map((c, i) => (
                      <th
                        key={c}
                        scope="col"
                        className={cn(
                          'w-[22%] p-5 text-center text-sm font-semibold sm:p-6',
                          i === 0 ? 'bg-brand-gold-500/[0.06] text-white' : 'text-slate-400'
                        )}
                      >
                        {c}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {ROWS.map((row) => (
                    <tr key={row.label} className="border-b border-white/[0.05] last:border-0">
                      <th scope="row" className="p-5 text-sm font-medium text-slate-200 sm:p-6 sm:text-[15px]">
                        {row.label}
                      </th>
                      {row.values.map((v, i) => (
                        <td key={i} className={cn('p-5 sm:p-6', i === 0 && 'bg-brand-gold-500/[0.06]')}>
                          <Cell mark={v} highlight={i === 0} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className="mx-auto mt-4 max-w-4xl text-center text-xs text-slate-500">
            General comparison of how each option usually works. &ldquo;Sometimes&rdquo; means it depends on the service or group.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

'use client';

import React, { useId, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface FaqItem {
  id: string;
  title: string;
  content: string;
  category?: string;
}

/** Accessible accordion: buttons with aria-expanded, smooth height animation. */
export function FaqAccordion({ items, highlight }: { items: FaqItem[]; highlight?: string }) {
  const [open, setOpen] = useState<string | null>(items[0]?.id ?? null);
  const reduce = useReducedMotion();
  const baseId = useId();

  return (
    <ul className="space-y-3">
      {items.map((item) => {
        const isOpen = open === item.id;
        const panelId = `${baseId}-${item.id}`;
        return (
          <li
            key={item.id}
            className={cn(
              'overflow-hidden rounded-2xl border transition-[border-color,background-color] duration-300',
              isOpen ? 'border-brand-gold-500/40 bg-brand-dark-card' : 'border-white/[0.07] bg-brand-dark-card/50 hover:border-white/15'
            )}
          >
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : item.id)}
                className="flex min-h-[60px] w-full items-center justify-between gap-4 p-5 text-left"
              >
                <span className="font-display text-base font-bold text-white sm:text-lg">
                  <Highlighted text={item.title} query={highlight} />
                </span>
                <span
                  className={cn(
                    'grid h-8 w-8 flex-shrink-0 place-items-center rounded-full border transition-all duration-300 ease-brand',
                    isOpen ? 'rotate-45 border-brand-gold-500/40 bg-brand-gold-500/10 text-brand-gold-400' : 'border-white/15 text-brand-gold-400'
                  )}
                  aria-hidden="true"
                >
                  <Plus className="h-4 w-4" />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  initial={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  animate={reduce ? { opacity: 1 } : { height: 'auto', opacity: 1 }}
                  exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="px-5 pb-5 text-sm leading-relaxed text-slate-400 sm:text-base">
                    {item.category && (
                      <span className="mb-2 inline-block rounded-full bg-white/[0.05] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                        {item.category}
                      </span>
                    )}
                    <p>
                      <Highlighted text={item.content} query={highlight} />
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}

/** Marks the search term inside text. */
function Highlighted({ text, query }: { text: string; query?: string }) {
  const q = query?.trim();
  if (!q) return <>{text}</>;
  const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const parts = text.split(new RegExp(`(${escaped})`, 'gi'));
  return (
    <>
      {parts.map((part, i) =>
        part.toLowerCase() === q.toLowerCase() ? (
          <mark key={i} className="rounded bg-brand-gold-500/25 px-0.5 text-inherit">
            {part}
          </mark>
        ) : (
          <React.Fragment key={i}>{part}</React.Fragment>
        )
      )}
    </>
  );
}

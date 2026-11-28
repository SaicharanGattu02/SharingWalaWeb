'use client';

import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, List } from 'lucide-react';
import { cn } from '@/lib/utils';

interface TocItem {
  id: string;
  label: string;
}

function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);
}

/**
 * Readable layout for legal / policy pages.
 * The table of contents is built from the page's own <h2> headings, so the
 * legal text itself is never duplicated or changed. Desktop: sticky sidebar
 * with the current section highlighted. Mobile: collapsible "On this page".
 */
export function LegalLayout({ children }: { children: React.ReactNode }) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [toc, setToc] = useState<TocItem[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const root = contentRef.current;
    if (!root) return;
    const headings = Array.from(root.querySelectorAll('h2'));
    const items = headings.map((h, i) => {
      if (!h.id) h.id = slugify(h.textContent || `section-${i + 1}`) || `section-${i + 1}`;
      h.classList.add('scroll-mt-28');
      return { id: h.id, label: h.textContent || `Section ${i + 1}` };
    });
    setToc(items);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActiveId(visible[0].target.id);
      },
      { rootMargin: '-20% 0px -65% 0px' }
    );
    headings.forEach((h) => observer.observe(h));
    return () => observer.disconnect();
  }, []);

  const links = (onClick?: () => void) => (
    <ul className="space-y-1">
      {toc.map((item) => (
        <li key={item.id}>
          <a
            href={`#${item.id}`}
            onClick={onClick}
            aria-current={activeId === item.id ? 'location' : undefined}
            className={cn(
              'block rounded-lg border-l-2 py-1.5 pl-3 pr-2 text-sm leading-snug transition-colors duration-300',
              activeId === item.id
                ? 'border-brand-gold-500 bg-brand-gold-500/[0.06] text-white'
                : 'border-transparent text-slate-400 hover:border-white/20 hover:text-slate-200'
            )}
          >
            {item.label}
          </a>
        </li>
      ))}
    </ul>
  );

  return (
    <div className="container-x py-14 sm:py-20">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-14">
        {/* Mobile: collapsible contents */}
        {toc.length > 1 && (
          <div className="lg:hidden">
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-expanded={mobileOpen}
              aria-controls="legal-toc-mobile"
              className="flex min-h-[48px] w-full items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-4 text-sm font-bold text-white"
            >
              <span className="flex items-center gap-2">
                <List className="h-4 w-4 text-brand-gold-400" aria-hidden="true" />
                On this page
              </span>
              <ChevronDown className={cn('h-4 w-4 transition-transform duration-300', mobileOpen && 'rotate-180')} aria-hidden="true" />
            </button>
            {mobileOpen && (
              <nav id="legal-toc-mobile" aria-label="On this page" className="mt-2 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3">
                {links(() => setMobileOpen(false))}
              </nav>
            )}
          </div>
        )}

        {/* Desktop: sticky contents */}
        <aside className="hidden lg:block">
          {toc.length > 1 && (
            <nav aria-label="On this page" className="sticky top-28">
              <p className="eyebrow mb-4">On this page</p>
              {links()}
            </nav>
          )}
        </aside>

        {/* Content: the page's own markup, restyled for comfortable reading */}
        <div
          ref={contentRef}
          className={cn(
            'max-w-[70ch] space-y-10 text-[15px] leading-[1.8] text-slate-300 sm:text-base',
            '[&_section]:space-y-3',
            '[&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:tracking-tight [&_h2]:text-white',
            '[&_h3]:font-display [&_h3]:text-lg [&_h3]:font-bold [&_h3]:text-white',
            '[&_strong]:text-slate-100 [&_a]:text-brand-gold-400 [&_a]:underline [&_a]:underline-offset-4 [&_a:hover]:text-brand-gold-300',
            '[&_ul]:space-y-2 [&_ol]:space-y-2 [&_li]:marker:text-brand-gold-500'
          )}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

import React from 'react';
import Link from 'next/link';
import { ChevronRight, Home } from 'lucide-react';
import { Reveal } from '@/components/motion/Reveal';
import { RouteLine } from '@/components/motion/RouteLine';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  badge?: string;
  title: string;
  description: string;
  breadcrumbs?: BreadcrumbItem[];
  /** Optional actions (buttons) under the description. */
  children?: React.ReactNode;
}

/** Shared hero for every inner page — same identity on every page. */
export function PageHeader({ badge, title, description, breadcrumbs, children }: PageHeaderProps) {
  return (
    <header className="grain relative overflow-hidden border-b border-white/[0.06] pb-16 pt-32 md:pb-20 md:pt-40">
      <div className="aurora" aria-hidden="true" />
      <div className="bg-grid-subtle absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" aria-hidden="true" />

      <div className="container-x relative z-10 text-center">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <Reveal y={10}>
            <nav aria-label="Breadcrumb" className="mb-7 flex items-center justify-center">
              <ol className="flex flex-wrap items-center justify-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-slate-400 backdrop-blur">
                <li>
                  <Link href="/" className="flex items-center gap-1 transition-colors hover:text-brand-gold-400">
                    <Home className="h-3.5 w-3.5" />
                    <span>Home</span>
                  </Link>
                </li>
                {breadcrumbs.map((crumb, idx) => (
                  <li key={idx} className="flex items-center gap-1.5">
                    <ChevronRight className="h-3 w-3 text-slate-600" aria-hidden="true" />
                    {crumb.href ? (
                      <Link href={crumb.href} className="transition-colors hover:text-brand-gold-400">
                        {crumb.label}
                      </Link>
                    ) : (
                      <span aria-current="page" className="text-brand-gold-400">
                        {crumb.label}
                      </span>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
          </Reveal>
        )}

        {badge && (
          <Reveal delay={0.05} y={12}>
            <p className="eyebrow mb-4 justify-center">{badge}</p>
          </Reveal>
        )}

        <Reveal delay={0.1}>
          <h1 className="mx-auto max-w-4xl text-balance font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl">
            {title}
          </h1>
        </Reveal>

        <Reveal delay={0.18}>
          <p className="mx-auto mt-5 max-w-2xl text-pretty text-base leading-relaxed text-slate-400 sm:text-lg">{description}</p>
        </Reveal>

        {children && (
          <Reveal delay={0.24}>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">{children}</div>
          </Reveal>
        )}

        <Reveal delay={0.3}>
          <RouteLine className="mx-auto mt-10 h-6 w-40 sm:w-56" />
        </Reveal>
      </div>
    </header>
  );
}

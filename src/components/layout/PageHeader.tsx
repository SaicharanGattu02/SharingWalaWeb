import React from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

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

/** Shared hero for every inner page. CSS entrance so it shows before JavaScript loads. */
export function PageHeader({ badge, title, description, breadcrumbs, children }: PageHeaderProps) {
  return (
    <header className="inner-mast relative overflow-hidden border-b border-white/[0.06] pb-16 pt-32 md:pb-20 md:pt-40">
      <div className="mast-peaks" aria-hidden="true" />
      <div className="aurora" aria-hidden="true" />
      <div
        className="bg-grid-subtle absolute inset-0 [mask-image:radial-gradient(ellipse_60%_60%_at_50%_0%,black,transparent)]"
        aria-hidden="true"
      />

      <div className="container-x relative z-10 text-center">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <div className="anim-rise" style={{ animationDelay: '0s' }}>
            <nav aria-label="Breadcrumb" className="mb-8 flex items-center justify-center">
              <ol className="flex flex-wrap items-center justify-center gap-1.5 text-xs font-medium text-slate-500">
                <li>
                  <Link href="/" className="transition-colors hover:text-white">
                    Home
                  </Link>
                </li>
                {breadcrumbs.map((crumb, idx) => (
                  <li key={idx} className="flex items-center gap-1.5">
                    <ChevronRight className="h-3 w-3 text-slate-600" aria-hidden="true" />
                    {crumb.href ? (
                      <Link href={crumb.href} className="transition-colors hover:text-white">
                        {crumb.label}
                      </Link>
                    ) : (
                      <span aria-current="page" className="text-slate-300">
                        {crumb.label}
                      </span>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
          </div>
        )}

        {badge && (
          <div className="anim-rise" style={{ animationDelay: '0.04s' }}>
            <p className="eyebrow mb-5 justify-center">{badge}</p>
          </div>
        )}

        <div className="anim-rise" style={{ animationDelay: '0.08s' }}>
          <h1 className="mx-auto max-w-4xl text-balance font-display text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl">
            {title}
          </h1>
        </div>

        <div className="anim-rise" style={{ animationDelay: '0.14s' }}>
          <p className="mx-auto mt-6 max-w-2xl text-pretty text-base leading-relaxed text-slate-400 sm:text-lg">{description}</p>
        </div>

        {children && (
          <div className="anim-rise" style={{ animationDelay: '0.2s' }}>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">{children}</div>
          </div>
        )}
      </div>
    </header>
  );
}

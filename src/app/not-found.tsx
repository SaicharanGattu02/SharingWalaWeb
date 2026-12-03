import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Home, Smartphone, LifeBuoy, Compass, HelpCircle, BookOpen } from 'lucide-react';

const HELPFUL = [
  { name: 'How It Works', href: '/how-it-works', icon: Compass },
  { name: 'Help & Support', href: '/support', icon: LifeBuoy },
  { name: 'FAQ', href: '/faq', icon: HelpCircle },
  { name: 'Blog', href: '/blog', icon: BookOpen },
];

/** Route-not-found illustration: the brand route that breaks off mid-way. */
function BrokenRoute() {
  return (
    <svg aria-hidden="true" viewBox="0 0 320 90" className="mx-auto h-20 w-72 sm:w-80" fill="none">
      <path
        d="M16 60 C70 20, 110 80, 150 45"
        stroke="rgba(245,176,11,0.6)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeDasharray="2 10"
        className="animate-route-dash"
      />
      <path d="M186 40 C220 15, 260 70, 304 30" stroke="rgba(148,163,184,0.35)" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="2 10" />
      <circle cx="16" cy="60" r="7" fill="#07090D" stroke="#F5B00B" strokeWidth="3" />
      <circle cx="304" cy="30" r="7" fill="#334155" />
      <g transform="translate(168 42)">
        <circle r="14" fill="#10141B" stroke="rgba(245,176,11,0.5)" strokeWidth="1.5" />
        <path d="M-5 -5 L5 5 M5 -5 L-5 5" stroke="#F5B00B" strokeWidth="2.5" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export default function NotFound() {
  return (
    <section className="grain relative flex min-h-[85vh] items-center justify-center overflow-hidden px-4 pb-20 pt-32 text-center sm:px-6">
      <div className="aurora" aria-hidden="true" />
      <div className="relative z-10 mx-auto max-w-xl">
        <div className="anim-rise" style={{ animationDelay: '0s' }}>
          <p className="eyebrow justify-center">404 · Route not found</p>
        </div>
        <div className="anim-rise" style={{ animationDelay: '0.08s' }}>
          <h1 className="mt-4 font-display text-7xl font-extrabold tracking-tight text-white sm:text-8xl">
            4<span className="text-brand-gold-500">0</span>4
          </h1>
        </div>
        <div className="anim-rise" style={{ animationDelay: '0.14s' }}>
          <BrokenRoute />
        </div>
        <div className="anim-rise" style={{ animationDelay: '0.2s' }}>
          <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">This page has detoured off course</h2>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate-400 sm:text-base">
            The page or route you are attempting to reach does not exist, has been moved, or is temporarily
            unavailable. Let&apos;s get you back on the main commute path.
          </p>
        </div>
        <div className="anim-rise" style={{ animationDelay: '0.26s' }}>
          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <Button href="/" leftIcon={<Home className="h-4 w-4" />}>
              Back to Home
            </Button>
            <Button href="/download" variant="secondary" leftIcon={<Smartphone className="h-4 w-4" />}>
              Download App
            </Button>
          </div>
        </div>
        <div className="anim-rise" style={{ animationDelay: '0.32s' }}>
          <nav aria-label="Helpful links" className="mt-10">
            <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {HELPFUL.map(({ name, href, icon: Icon }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-white/[0.07] bg-white/[0.03] px-3 text-sm font-semibold text-slate-300 transition-colors duration-300 hover:border-brand-gold-500/40 hover:text-white"
                  >
                    <Icon className="h-4 w-4 text-brand-gold-400" aria-hidden="true" />
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </section>
  );
}

'use client';

import React from 'react';
import { LogIn } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Spinner } from '@/components/sw/ui';
import { useAuth } from '@/lib/sw/auth';

/** Renders children only for signed-in visitors; others get a friendly sign-in card. */
export function SignedIn({
  title,
  body,
  children,
  browse = { href: '/stays', label: 'Browse stays' },
}: {
  title: string;
  body: string;
  children: React.ReactNode;
  browse?: { href: string; label: string };
}) {
  const { ready, user, requireLogin } = useAuth();
  if (!ready) {
    return (
      <div className="grid min-h-[40vh] place-items-center">
        <Spinner />
      </div>
    );
  }
  if (!user) {
    return (
      <div className="container-x">
        <div className="mx-auto mt-10 max-w-md rounded-3xl border border-white/10 bg-ink-850 p-8 text-center">
          <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-brand-gold-500/10 text-brand-gold-400">
            <LogIn className="h-7 w-7" />
          </div>
          <h1 className="mt-5 font-display text-2xl font-bold text-white">{title}</h1>
          <p className="mt-2 text-sm text-slate-400">{body}</p>
          <Button className="mt-6 w-full" size="lg" onClick={() => requireLogin()}>
            Sign in with mobile number
          </Button>
          <Button href={browse.href} variant="ghost" className="mt-2 w-full">
            {browse.label}
          </Button>
        </div>
      </div>
    );
  }
  return <>{children}</>;
}

export function PageTitle({ eyebrow, title, children }: { eyebrow?: string; title: string; children?: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h1 className="mt-3 font-display text-3xl font-extrabold text-white sm:text-4xl">{title}</h1>
      </div>
      {children}
    </div>
  );
}

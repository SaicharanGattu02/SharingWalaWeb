import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Home, Search, Smartphone } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center py-24 px-4 sm:px-6 lg:px-8 text-center relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand-gold-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-lg mx-auto relative z-10 space-y-6">
        <Badge variant="gold">404 • Route Diverted</Badge>

        <h1 className="text-7xl font-black text-white tracking-tight">
          4<span className="text-brand-gold-500">0</span>4
        </h1>

        <h2 className="text-2xl font-bold text-white">
          This Page Has Detoured Off Course
        </h2>

        <p className="text-sm text-slate-400 leading-relaxed">
          The page or route you are attempting to reach does not exist, has been
          moved, or is temporarily unavailable. Let&apos;s get you back on the
          main commute path.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
          <Button href="/" variant="primary" size="md" leftIcon={<Home className="w-4 h-4" />}>
            Back to Home
          </Button>
          <Button href="/download" variant="secondary" size="md" leftIcon={<Smartphone className="w-4 h-4" />}>
            Download App
          </Button>
        </div>

        <div className="pt-6 text-xs text-slate-400">
          Need assistance? Visit our{' '}
          <Link href="/support" className="text-brand-gold-400 underline">
            Help Center
          </Link>{' '}
          or{' '}
          <Link href="/contact" className="text-brand-gold-400 underline">
            Contact Support
          </Link>
          .
        </div>
      </div>
    </div>
  );
}


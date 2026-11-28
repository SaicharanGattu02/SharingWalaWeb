import React from 'react';
import { Apple, Play, Smartphone } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Magnetic } from '@/components/motion/Magnetic';
import { Reveal } from '@/components/motion/Reveal';
import { RouteLine } from '@/components/motion/RouteLine';
import { SITE_CONFIG } from '@/lib/constants';

export function FinalCta() {
  return (
    <section aria-labelledby="cta-title" className="section relative">
      <div className="container-x">
        <Reveal>
          <div className="grain relative overflow-hidden rounded-[2rem] border border-brand-gold-500/25 bg-gradient-to-br from-brand-gold-500/[0.12] via-[#121a26] to-[#0B0F17] px-6 py-14 text-center shadow-card sm:px-12 sm:py-20">
            <div className="aurora opacity-70" aria-hidden="true" />
            <div className="relative">
              <RouteLine className="mx-auto mb-8 h-6 w-40" />
              <h2 id="cta-title" className="mx-auto max-w-3xl text-balance font-display text-3xl font-extrabold leading-tight text-white sm:text-5xl">
                Your next commute could cost a lot less.
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-base text-slate-300 sm:text-lg">
                Free on Android and iOS. Join verified commuters sharing the ride today.
              </p>
              <div className="mt-10 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
                <Magnetic>
                  <Button href="/download" size="lg" className="w-full sm:w-auto" leftIcon={<Smartphone className="h-5 w-5" />}>
                    Download the app
                  </Button>
                </Magnetic>
                <Button href={SITE_CONFIG.downloadUrls.android} external variant="secondary" size="lg" leftIcon={<Play className="h-4 w-4" />}>
                  Google Play
                </Button>
                <Button href={SITE_CONFIG.downloadUrls.ios} external variant="secondary" size="lg" leftIcon={<Apple className="h-4 w-4" />}>
                  App Store
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

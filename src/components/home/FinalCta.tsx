import React from 'react';
import { Apple, Play } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/motion/Reveal';
import { RouteLine } from '@/components/motion/RouteLine';
import { SITE_CONFIG } from '@/lib/constants';

export function FinalCta() {
  return (
    <section aria-labelledby="cta-title" className="section relative">
      <div className="container-x">
        <Reveal>
          <div className="relative overflow-hidden rounded-[32px] border border-white/[0.08] bg-ink-850 px-6 py-16 text-center shadow-lift sm:px-12 sm:py-24">
            <div className="aurora" aria-hidden="true" />
            <div
              className="bg-grid-subtle absolute inset-0 [mask-image:radial-gradient(ellipse_60%_70%_at_50%_0%,black,transparent)]"
              aria-hidden="true"
            />
            <div className="relative">
              <RouteLine className="mx-auto mb-10 h-6 w-36" />
              <h2
                id="cta-title"
                className="mx-auto max-w-3xl text-balance font-display text-3xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl"
              >
                Your next commute could cost a lot less.
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-base text-slate-400 sm:text-lg">
                Free on Android and iOS. Join verified commuters who share the ride every day.
              </p>
              <div className="mt-10 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
                <Button href={SITE_CONFIG.downloadUrls.android} external size="lg" leftIcon={<Play className="h-4 w-4" />}>
                  Get it on Google Play
                </Button>
                <Button href={SITE_CONFIG.downloadUrls.ios} external variant="light" size="lg" leftIcon={<Apple className="h-4 w-4" />}>
                  Download on the App Store
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

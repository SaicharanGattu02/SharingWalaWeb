import React from 'react';
import { Smartphone, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Magnetic } from '@/components/motion/Magnetic';
import { Reveal } from '@/components/motion/Reveal';
import { RouteLine } from '@/components/motion/RouteLine';

interface CtaBandProps {
  title: string;
  description: string;
  secondary?: { label: string; href: string };
}

/** Closing call-to-action shared by the Features / How it works / About pages. */
export function CtaBand({ title, description, secondary }: CtaBandProps) {
  return (
    <section aria-labelledby="cta-heading" className="section">
      <div className="container-x">
        <Reveal>
          <div className="grain relative overflow-hidden rounded-[2rem] border border-brand-gold-500/25 bg-gradient-to-b from-brand-gold-500/[0.09] via-brand-dark-card/80 to-brand-dark-bg px-6 py-14 text-center shadow-card sm:px-12 sm:py-20">
            <div className="aurora opacity-70" aria-hidden="true" />
            <div className="relative z-10 mx-auto max-w-2xl">
              <RouteLine className="mx-auto mb-8 h-6 w-36 sm:w-48" />
              <h2
                id="cta-heading"
                className="text-balance font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-4xl md:text-5xl"
              >
                {title}
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-pretty text-base leading-relaxed text-slate-300 sm:text-lg">{description}</p>
              <div className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
                <Magnetic className="w-full justify-center sm:w-auto">
                  <Button href="/download" size="lg" className="w-full sm:w-auto" leftIcon={<Smartphone className="h-5 w-5" />}>
                    Download SharingWala
                  </Button>
                </Magnetic>
                {secondary && (
                  <Button
                    href={secondary.href}
                    variant="secondary"
                    size="lg"
                    className="w-full sm:w-auto"
                    rightIcon={<ArrowRight className="h-4 w-4" />}
                  >
                    {secondary.label}
                  </Button>
                )}
              </div>
              <p className="mt-5 text-xs text-slate-500">Free on Android &amp; iOS</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

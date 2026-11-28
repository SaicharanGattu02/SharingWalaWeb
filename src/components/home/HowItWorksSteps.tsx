import React from 'react';
import Link from 'next/link';
import { ArrowRight, Download, Route, Search, ShieldCheck } from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { StaggerGroup, StaggerItem } from '@/components/motion/Reveal';

const STEPS = [
  { icon: Download, title: 'Download & verify', body: 'Get the free app and sign in with your mobile number and a one-time code.' },
  { icon: Route, title: 'Add your route', body: 'Ride as a passenger or offer empty seats. Save your home and office for automatic matches.' },
  { icon: Search, title: 'Match & coordinate', body: 'Find rides by time and route overlap. Agree on pickup points with in-app chat or calls.' },
  { icon: ShieldCheck, title: 'Ride & split fuel', body: 'Travel with SOS protection, split the fuel cost fairly and rate your co-riders.' },
];

export function HowItWorksSteps() {
  return (
    <section aria-labelledby="steps-title" className="section relative border-t border-white/[0.06]">
      <div className="container-x">
        <SectionHeading
          id="steps-title"
          eyebrow="How it works"
          title={<>Ready in <span className="text-gradient-gold">under three minutes</span></>}
          description="No paperwork for riders. Download, verify and you're ready for your next commute."
        />

        <StaggerGroup className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {/* Connecting route line on large screens */}
          <div
            aria-hidden="true"
            className="absolute left-[12%] right-[12%] top-8 hidden h-px border-t-2 border-dashed border-brand-gold-500/30 lg:block"
          />
          {STEPS.map(({ icon: Icon, title, body }, i) => (
            <StaggerItem key={title} className="relative">
              <div className="flex flex-col items-center text-center lg:items-center">
                <span className="relative grid h-16 w-16 place-items-center rounded-2xl border border-brand-gold-500/30 bg-[#0f1520] shadow-glow-gold">
                  <Icon className="h-7 w-7 text-brand-gold-400" aria-hidden="true" />
                  <span className="absolute -right-2 -top-2 grid h-6 w-6 place-items-center rounded-full bg-brand-gold-500 text-xs font-extrabold text-slate-950">
                    {i + 1}
                  </span>
                </span>
                <h3 className="mt-5 font-display text-lg font-bold text-white">{title}</h3>
                <p className="mt-2 max-w-xs text-sm leading-relaxed text-slate-400">{body}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>

        <div className="mt-12 text-center">
          <Link
            href="/how-it-works"
            className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-bold text-slate-300 transition-colors hover:text-brand-gold-400"
          >
            Read the full guide <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

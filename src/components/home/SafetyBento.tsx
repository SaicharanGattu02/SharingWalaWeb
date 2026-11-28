import React from 'react';
import Link from 'next/link';
import { ArrowRight, BadgeCheck, Coffee, Gauge, MessageCircle, UserRound, Vibrate } from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { SpotlightCard } from '@/components/motion/SpotlightCard';
import { StaggerGroup, StaggerItem } from '@/components/motion/Reveal';
import { cn } from '@/lib/utils';

const FEATURES = [
  {
    icon: Vibrate,
    title: 'Shake-to-SOS',
    body: 'In an emergency, shake your phone. Your live location is shared instantly with your trusted contacts.',
    span: 'md:col-span-4',
    accent: 'text-rose-400 bg-rose-500/10',
  },
  {
    icon: BadgeCheck,
    title: 'Every driver is checked',
    body: 'Hosts upload their driving licence and vehicle RC. Our team reviews each one by hand before approval.',
    span: 'md:col-span-2',
    accent: 'text-brand-gold-400 bg-brand-gold-500/10',
  },
  {
    icon: UserRound,
    title: 'Women-only rides',
    body: 'Turn on the women-only filter to match only with verified women drivers and riders.',
    span: 'md:col-span-2',
    accent: 'text-pink-300 bg-pink-500/10',
  },
  {
    icon: MessageCircle,
    title: 'Private chat & calls',
    body: 'Agree on pickup points inside the app. Your phone number is never shown to co-riders.',
    span: 'md:col-span-4',
    accent: 'text-sky-300 bg-sky-500/10',
  },
  {
    icon: Coffee,
    title: 'Meet people nearby',
    body: 'Join coffee meetups, sports and game nights with verified people in your city — everyone pays their own way.',
    span: 'md:col-span-3',
    accent: 'text-emerald-300 bg-emerald-500/10',
    href: '/explore',
  },
  {
    icon: Gauge,
    title: 'Fair-price caps',
    body: 'Prices are capped per kilometre so rides stay cost-sharing only — nobody runs a taxi business.',
    span: 'md:col-span-3',
    accent: 'text-amber-300 bg-amber-500/10',
  },
];

export function SafetyBento() {
  return (
    <section aria-labelledby="safety-title" className="section relative">
      <div className="container-x">
        <SectionHeading
          id="safety-title"
          eyebrow="Safety first"
          title={<>Built for trust, <span className="text-gradient-gold">every kilometre</span></>}
          description="Unlike open WhatsApp groups, everyone on SharingWala is verified and every ride has safety built in."
        />

        <StaggerGroup className="grid gap-4 md:grid-cols-6">
          {FEATURES.map(({ icon: Icon, title, body, span, accent, href }) => (
            <StaggerItem key={title} className={span}>
              <SpotlightCard className="flex h-full flex-col p-6 sm:p-8">
                <span className={cn('grid h-12 w-12 place-items-center rounded-2xl', accent)}>
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-display text-xl font-bold text-white">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400 sm:text-base">{body}</p>
                {href && (
                  <Link
                    href={href}
                    className="mt-5 inline-flex min-h-[44px] items-center gap-1.5 self-start text-sm font-bold text-brand-gold-400 hover:text-brand-gold-300"
                  >
                    Explore meetups <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                )}
              </SpotlightCard>
            </StaggerItem>
          ))}
        </StaggerGroup>

        <div className="mt-10 text-center">
          <Link
            href="/features"
            className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-bold text-slate-300 transition-colors hover:text-brand-gold-400"
          >
            See all features &amp; safety tools <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

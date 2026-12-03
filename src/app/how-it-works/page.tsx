import React from 'react';
import type { Metadata } from 'next';
import {
  Smartphone,
  ShieldCheck,
  Search,
  MessageSquare,
  Star,
  Car,
  ArrowRight,
  UserRound,
  KeyRound,
  CheckCircle2,
  Activity,
  Lock,
} from 'lucide-react';

import { PageHeader } from '@/components/layout/PageHeader';
import { Button } from '@/components/ui/Button';
import { SpotlightCard } from '@/components/motion/SpotlightCard';
import { StaggerGroup, StaggerItem, Reveal } from '@/components/motion/Reveal';
import { SectionHeading } from '@/components/sections/fh-SectionHeading';
import { StepTimeline, type TimelineStep } from '@/components/sections/fh-StepTimeline';
import { CtaBand } from '@/components/sections/fh-CtaBand';
import { SITE_CONFIG } from '@/lib/constants';
import { JsonLd } from '@/components/seo/JsonLd';

export const metadata: Metadata = {
  title: 'How It Works | Step-by-Step Commuter Guide',
  description:
    'Learn how SharingWala works in 6 easy steps: OTP login, driver KYC verification, route searching, in-app encrypted calling, and safe completed rides.',
  alternates: {
    canonical: '/how-it-works',
  },
  keywords: [
    'how carpooling works',
    'how to bikepool',
    'SharingWala guide',
    'carpool onboarding process',
    'offer a ride workflow',
    'find carpool daily',
  ],
  openGraph: {
    title: `How It Works | Step-by-Step Guide | ${SITE_CONFIG.name}`,
    description:
      'Learn how to find rides, offer seats, and save fuel costs with SharingWala in 6 simple steps.',
    url: `https://${SITE_CONFIG.domain}/how-it-works`,
    siteName: SITE_CONFIG.name,
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'How SharingWala Works' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `How It Works | ${SITE_CONFIG.name}`,
    description: 'Find rides, offer seats, and save fuel costs in 6 simple steps.',
    images: ['/twitter-image'],
  },
};

const breadcrumbsData = [
  { name: 'Home', url: '/' },
  { name: 'How It Works', url: '/how-it-works' },
];

const steps: TimelineStep[] = [
  {
    step: '01',
    title: 'Quick OTP sign-in',
    desc: 'Download the app and enter your 10-digit mobile number. You receive a 6-digit SMS OTP — no passwords, no complicated onboarding.',
    icon: <Smartphone className="h-6 w-6 text-brand-gold-500" aria-hidden="true" />,
    tag: 'Fast & secure',
  },
  {
    step: '02',
    title: 'Choose your role & preferences',
    desc: 'Set your primary commute role as Passenger or Driver. Turn on Women-Only matching, add your office route, and pick carpool or bikepool.',
    icon: <Car className="h-6 w-6 text-brand-carpool-emerald" aria-hidden="true" />,
    tag: 'Your profile',
  },
  {
    step: '03',
    title: 'Driver KYC verification (for hosts)',
    desc: 'Vehicle hosts upload their government Driving License and RC. Our admin compliance team reviews the documents before awarding the Gold Verified badge.',
    icon: <ShieldCheck className="h-6 w-6 text-brand-gold-500" aria-hidden="true" />,
    tag: 'Safety verified',
  },
  {
    step: '04',
    title: 'Search or post empty seats',
    desc: 'Enter your pickup and destination landmarks (e.g. Ameerpet to Gachibowli). Filter by route match, vehicle type and departure time.',
    icon: <Search className="h-6 w-6 text-brand-bikepool-sapphire" aria-hidden="true" />,
    tag: 'Route matching',
  },
  {
    step: '05',
    title: 'In-app chat & calling',
    desc: 'Agree on the exact pickup spot with in-app chat and free calling — without ever sharing your phone number.',
    icon: <MessageSquare className="h-6 w-6 text-brand-gold-400" aria-hidden="true" />,
    tag: 'Privacy protected',
  },
  {
    step: '06',
    title: 'Ride safely & split the cost',
    desc: 'Travel with Shake SOS protection active. Settle direct fuel contributions transparently and leave a verified rating after the ride.',
    icon: <Star className="h-6 w-6 text-brand-gold-400" aria-hidden="true" />,
    tag: 'Fair cost sharing',
  },
];

const roles = [
  {
    icon: UserRound,
    label: 'Passenger mode',
    title: 'Find Rides',
    accent: 'text-brand-carpool-emerald',
    ring: 'border-brand-carpool/30 bg-brand-carpool/10',
    points: [
      'Search verified hosts heading your way',
      'Filter by carpool or bikepool and departure time',
      'Coordinate pickup in-app, number stays private',
      'Share only the direct fuel cost',
    ],
  },
  {
    icon: KeyRound,
    label: 'Host mode',
    title: 'Offer Ride',
    accent: 'text-brand-gold-400',
    ring: 'border-brand-gold-500/30 bg-brand-gold-500/10',
    points: [
      'Get KYC-verified once with License & RC',
      'Post empty seats on your daily route',
      'Accept co-riders who match your route',
      'Share fuel and toll costs with your co-riders',
    ],
  },
];

const onTheRide = [
  {
    icon: Activity,
    title: 'Shake SOS stays on',
    desc: 'A firm shake during a trip opens SOS, so you can alert your trusted contacts with your live location in one tap.',
  },
  {
    icon: ShieldCheck,
    title: 'Verified hosts only',
    desc: 'Every host’s licence and vehicle documents are checked by our admin team before they can offer seats.',
  },
  {
    icon: Lock,
    title: 'Private by default',
    desc: 'Chat and calls happen inside the app, so personal phone numbers are never shared.',
  },
];

export default function HowItWorksPage() {
  return (
    <div>
      <JsonLd type="Breadcrumbs" data={breadcrumbsData} />
      <PageHeader
        badge="User guide"
        title="How SharingWala works"
        description="A simple, 6-step journey from installing the app to sharing your first workplace commute."
        breadcrumbs={[{ label: 'How It Works' }]}
      >
        <Button href="/download" leftIcon={<Smartphone className="h-4 w-4" />}>
          Get the app
        </Button>
        <Button href="/features" variant="secondary" rightIcon={<ArrowRight className="h-4 w-4" />}>
          Explore features
        </Button>
      </PageHeader>

      {/* Step timeline */}
      <section aria-labelledby="steps-heading" className="section">
        <div className="container-x">
          <SectionHeading
            id="steps-heading"
            align="center"
            eyebrow="Six simple stops"
            title={
              <>
                From sign-up to your <span className="text-gradient-gold">first shared ride</span>
              </>
            }
            description="Follow the route — each stop takes just a minute or two inside the app."
          />
          <div className="mx-auto mt-14 max-w-5xl sm:mt-16">
            <StepTimeline steps={steps} />
          </div>
        </div>
      </section>

      {/* One app, two roles */}
      <section aria-labelledby="roles-heading" className="section border-t border-white/[0.06] bg-slate-950/40">
        <div className="container-x">
          <SectionHeading
            id="roles-heading"
            eyebrow="One app, dual roles"
            title="Passenger today, host tomorrow?"
            description="You never need two separate apps. A single tap switches your interface between “Find Rides” (passenger mode) and “Offer Ride” (host mode)."
          />
          <StaggerGroup className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
            {roles.map((r) => (
              <StaggerItem key={r.title}>
                <SpotlightCard className="h-full p-6 sm:p-8">
                  <div className="flex items-center gap-4">
                    <span className={`grid h-12 w-12 place-items-center rounded-xl border ${r.ring}`}>
                      <r.icon className={`h-6 w-6 ${r.accent}`} aria-hidden="true" />
                    </span>
                    <div>
                      <p className={`text-xs font-bold uppercase tracking-[0.16em] ${r.accent}`}>{r.label}</p>
                      <h3 className="font-display text-2xl font-bold text-white">{r.title}</h3>
                    </div>
                  </div>
                  <ul className="mt-6 space-y-3">
                    {r.points.map((p) => (
                      <li key={p} className="flex items-start gap-3 text-sm text-slate-300 sm:text-base">
                        <CheckCircle2 className={`mt-0.5 h-5 w-5 flex-shrink-0 ${r.accent}`} aria-hidden="true" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Safety on the ride */}
      <section aria-labelledby="ride-safety-heading" className="section border-t border-white/[0.06]">
        <div className="container-x">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <SectionHeading
                id="ride-safety-heading"
                eyebrow="While you ride"
                title="Safety travels with you"
                description="The protections you set up in the app keep working on every single trip."
              />
              <Reveal delay={0.15}>
                <div className="mt-8">
                  <Button href="/features#safety" variant="outline" rightIcon={<ArrowRight className="h-4 w-4" />}>
                    See all safety features
                  </Button>
                </div>
              </Reveal>
            </div>
            <StaggerGroup className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-7 lg:grid-cols-1">
              {onTheRide.map((item) => (
                <StaggerItem key={item.title}>
                  <SpotlightCard className="flex h-full flex-col gap-4 p-6 lg:flex-row lg:items-start">
                    <span className="grid h-11 w-11 flex-shrink-0 place-items-center rounded-xl border border-brand-gold-500/30 bg-brand-gold-500/10">
                      <item.icon className="h-5 w-5 text-brand-gold-400" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-bold text-white">{item.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-400">{item.desc}</p>
                    </div>
                  </SpotlightCard>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </div>
      </section>

      <CtaBand
        title="Ready for your first shared commute?"
        description="Install SharingWala, verify once, and start sharing seats with verified commuters on your route."
        secondary={{ label: 'Read the FAQ', href: '/faq' }}
      />
    </div>
  );
}

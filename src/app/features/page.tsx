import React from 'react';
import type { Metadata } from 'next';
import {
  Car,
  Bike,
  ShieldCheck,
  CheckCircle2,
  PhoneCall,
  Activity,
  Compass,
  Smartphone,
  ArrowRight,
  Coffee,
  Laptop,
  Dumbbell,
  Dice5,
  Utensils,
  Building2,
  MessageSquare,
  UserRoundCheck,
  Scale,
  Ban,
  BadgeCheck,
  Siren,
} from 'lucide-react';

import { PageHeader } from '@/components/layout/PageHeader';
import { Button } from '@/components/ui/Button';
import { SpotlightCard } from '@/components/motion/SpotlightCard';
import { Reveal, StaggerGroup, StaggerItem } from '@/components/motion/Reveal';
import { SectionHeading } from '@/components/sections/fh-SectionHeading';
import { CtaBand } from '@/components/sections/fh-CtaBand';
import { SITE_CONFIG } from '@/lib/constants';
import { JsonLd } from '@/components/seo/JsonLd';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Features & Safety | Advanced Carpool & Bikepool Capabilities',
  description:
    'Explore commuter features inside SharingWala: Hardware Shake SOS protection, 100% Admin KYC verification, in-app calling, and Women-Only commute filters.',
  alternates: {
    canonical: '/features',
  },
  keywords: [
    'carpool features',
    'Shake SOS safety sensor',
    'admin KYC verification carpool',
    'in-app calling',
    'women only carpool filter',
    'real time route matching',
    'bikepool features',
  ],
  openGraph: {
    title: `Platform Features & Safety Innovation | ${SITE_CONFIG.name}`,
    description:
      'Purpose-built features: Shake SOS, 100% KYC verification, in-app calling, and GPS route matching.',
    url: `https://${SITE_CONFIG.domain}/features`,
    siteName: SITE_CONFIG.name,
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Features and Safety - SharingWala' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Features & Safety Innovation | ${SITE_CONFIG.name}`,
    description: 'Hardware Shake SOS, verified commuter KYC, and in-app privacy calling.',
    images: ['/twitter-image'],
  },
};

const breadcrumbsData = [
  { name: 'Home', url: '/' },
  { name: 'Features & Safety', url: '/features' },
];

function Check({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <li className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300">
      <CheckCircle2 className={cn('mt-0.5 h-4 w-4 flex-shrink-0', className)} aria-hidden="true" />
      <span>{children}</span>
    </li>
  );
}

function TileIcon({ icon: Icon, tone }: { icon: React.ElementType; tone: 'gold' | 'emerald' | 'sapphire' | 'red' | 'violet' }) {
  const tones = {
    gold: 'border-brand-gold-500/30 bg-brand-gold-500/10 text-brand-gold-400',
    emerald: 'border-brand-carpool/30 bg-brand-carpool/10 text-brand-carpool-emerald',
    sapphire: 'border-brand-bikepool/30 bg-brand-bikepool/10 text-brand-bikepool-sapphire',
    red: 'border-red-500/30 bg-red-500/10 text-red-400',
    violet: 'border-violet-500/30 bg-violet-500/10 text-violet-300',
  };
  return (
    <span className={cn('grid h-12 w-12 flex-shrink-0 place-items-center rounded-xl border', tones[tone])}>
      <Icon className="h-6 w-6" aria-hidden="true" />
    </span>
  );
}

const meetupCategories = [
  {
    icon: Coffee,
    label: 'Coffee & cafés',
    title: 'Café hangouts & casual chats',
    desc: 'Meet fellow professionals at local specialty cafés for relaxed weekend-morning conversations.',
    tone: 'text-amber-400',
  },
  {
    icon: Laptop,
    label: 'Tech & startup',
    title: 'Founder & developer circles',
    desc: 'Connect with engineers, designers and founders near T-Hub and Knowledge City to demo ideas and swap insights.',
    tone: 'text-sky-400',
  },
  {
    icon: Dumbbell,
    label: 'Sports & fitness',
    title: 'Turf cricket & badminton',
    desc: 'Find players for weekend badminton doubles, morning cycling groups or box cricket, with court costs split equally.',
    tone: 'text-emerald-400',
  },
  {
    icon: Dice5,
    label: 'Board games',
    title: 'Board game evenings',
    desc: 'Gather a table of strategy and party-game fans in your neighbourhood after work.',
    tone: 'text-violet-300',
  },
  {
    icon: Utensils,
    label: 'Food walks',
    title: 'Night food walks',
    desc: 'Explore the city’s late-night food streets with a small, verified group.',
    tone: 'text-orange-400',
  },
];

const governance = [
  { icon: BadgeCheck, title: 'Manual licence & RC checks', desc: 'Host documents are reviewed by our compliance team before approval.' },
  { icon: Scale, title: 'Capped fuel splitting per km', desc: 'Per-kilometre price ceilings keep every ride cost-sharing only.' },
  { icon: Siren, title: 'SOS incident monitoring', desc: 'Emergency alerts raised in the app reach our admin incident desk.' },
  { icon: Ban, title: 'Zero tolerance for bad actors', desc: 'Accounts that break the community guidelines are removed permanently.' },
];

export default function FeaturesPage() {
  return (
    <div>
      <JsonLd type="Breadcrumbs" data={breadcrumbsData} />
      <PageHeader
        badge="Platform capabilities"
        title="Engineered for safety, savings & trust"
        description="Every feature in the SharingWala mobile app is purpose-built to solve real daily commuter challenges — from privacy protection to hardware emergency triggers."
        breadcrumbs={[{ label: 'Features' }]}
      >
        <Button href="/download" leftIcon={<Smartphone className="h-4 w-4" />}>
          Get the app
        </Button>
        <Button href="#safety" variant="secondary" rightIcon={<ArrowRight className="h-4 w-4" />}>
          Safety features
        </Button>
      </PageHeader>

      {/* ------------------------------------------------------------------ */}
      {/* Core bento                                                          */}
      {/* ------------------------------------------------------------------ */}
      <section aria-labelledby="core-heading" className="section">
        <div className="container-x">
          <SectionHeading
            id="core-heading"
            eyebrow="Everything in one app"
            title={
              <>
                Built around your <span className="text-gradient-gold">daily commute</span>
              </>
            }
            description="Two ways to ride, layered safety, and private communication — designed to work together on every trip."
          />

          <StaggerGroup className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Modes */}
            <StaggerItem className="lg:col-span-7">
              <SpotlightCard id="modes" className="flex h-full scroll-mt-28 flex-col p-6 sm:p-8">
                <div className="flex items-start gap-4">
                  <TileIcon icon={Car} tone="emerald" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-carpool-emerald">Commute modes</p>
                    <h3 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">Carpool &amp; bikepool in one app</h3>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-base">
                  Travel in an air-conditioned carpool, or take the agility of a two-wheeler to beat narrow-street gridlock.
                  SharingWala gives you total flexibility.
                </p>
                <div className="mt-6 grid flex-1 grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border border-brand-carpool/25 bg-brand-carpool/[0.06] p-5">
                    <div className="flex items-center gap-2 font-display text-lg font-bold text-white">
                      <Car className="h-5 w-5 text-brand-carpool-emerald" aria-hidden="true" />
                      Carpooling
                    </div>
                    <ul className="mt-3 space-y-2">
                      <Check className="text-brand-carpool-emerald">3–4 seats with AC comfort</Check>
                      <Check className="text-brand-carpool-emerald">Room for luggage</Check>
                      <Check className="text-brand-carpool-emerald">Vehicle model shown upfront</Check>
                    </ul>
                  </div>
                  <div className="rounded-xl border border-brand-bikepool/25 bg-brand-bikepool/[0.06] p-5">
                    <div className="flex items-center gap-2 font-display text-lg font-bold text-white">
                      <Bike className="h-5 w-5 text-brand-bikepool-sapphire" aria-hidden="true" />
                      Bikepooling
                    </div>
                    <ul className="mt-3 space-y-2">
                      <Check className="text-brand-bikepool-sapphire">One pillion seat</Check>
                      <Check className="text-brand-bikepool-sapphire">Faster through traffic</Check>
                      <Check className="text-brand-bikepool-sapphire">Budget-friendly cost sharing</Check>
                    </ul>
                  </div>
                </div>
              </SpotlightCard>
            </StaggerItem>

            {/* Shake SOS */}
            <StaggerItem className="lg:col-span-5">
              <SpotlightCard id="safety" className="relative flex h-full scroll-mt-28 flex-col overflow-hidden border-red-500/20 p-6 sm:p-8">
                <div className="flex items-start gap-4">
                  <TileIcon icon={Activity} tone="red" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-red-400">Hardware safety sensor</p>
                    <h3 className="mt-1 font-display text-2xl font-bold text-white">Shake-to-SOS</h3>
                  </div>
                </div>
                <div className="relative my-8 grid place-items-center" aria-hidden="true">
                  <span className="absolute h-28 w-28 animate-ping rounded-full bg-red-500/10 [animation-duration:2.4s]" />
                  <span className="absolute h-20 w-20 rounded-full border border-red-500/30" />
                  <span className="relative grid h-14 w-14 place-items-center rounded-full border border-red-500/50 bg-red-500/20 text-red-300">
                    <Activity className="h-7 w-7" />
                  </span>
                </div>
                <ul className="mt-auto space-y-2.5">
                  <Check className="text-red-400">A vigorous shake triggers a high-priority SOS.</Check>
                  <Check className="text-red-400">Your live GPS link goes to your trusted contacts.</Check>
                  <Check className="text-red-400">One-tap connection to local police and helplines.</Check>
                </ul>
              </SpotlightCard>
            </StaggerItem>

            {/* KYC */}
            <StaggerItem className="lg:col-span-4">
              <SpotlightCard className="flex h-full flex-col p-6 sm:p-7">
                <TileIcon icon={ShieldCheck} tone="gold" />
                <h3 className="mt-5 font-display text-xl font-bold text-white">Admin KYC verification</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  Every ride host submits a government Driving License and vehicle RC. Our compliance team reviews them
                  before the Gold Verified badge is awarded.
                </p>
              </SpotlightCard>
            </StaggerItem>

            {/* Women-only */}
            <StaggerItem className="lg:col-span-4">
              <SpotlightCard className="flex h-full flex-col p-6 sm:p-7">
                <TileIcon icon={UserRoundCheck} tone="violet" />
                <h3 className="mt-5 font-display text-xl font-bold text-white">Women-only commutes</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  Turn on the Women-Only preference to match exclusively with verified women riders and hosts.
                </p>
              </SpotlightCard>
            </StaggerItem>

            {/* Chat & calls */}
            <StaggerItem className="lg:col-span-4">
              <SpotlightCard id="communication" className="flex h-full scroll-mt-28 flex-col p-6 sm:p-7">
                <TileIcon icon={PhoneCall} tone="sapphire" />
                <h3 className="mt-5 font-display text-xl font-bold text-white">In-app chat &amp; calling</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  Coordinate pickups by calling or texting inside the app. Your phone number stays confidential.
                </p>
                <div className="mt-5 space-y-2" aria-hidden="true">
                  <div className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-brand-gold-500/15 px-3.5 py-2 text-xs text-brand-gold-200">
                    Reaching the metro pillar in 2 min
                  </div>
                  <div className="w-fit max-w-[85%] rounded-2xl rounded-bl-md bg-white/[0.06] px-3.5 py-2 text-xs text-slate-300">
                    Great — white car near the bus stop
                  </div>
                </div>
              </SpotlightCard>
            </StaggerItem>
          </StaggerGroup>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* Communication detail                                               */}
      {/* ------------------------------------------------------------------ */}
      <section aria-labelledby="privacy-heading" className="section border-t border-white/[0.06] bg-slate-950/40">
        <div className="container-x grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeading
              id="privacy-heading"
              eyebrow="Zero number exposure"
              title="Talk freely. Stay private."
              description="Never worry about sharing your personal phone number. Everything you need to coordinate a pickup happens inside SharingWala."
            />
            <Reveal delay={0.15}>
              <ul className="mt-8 space-y-3">
                <Check className="text-brand-bikepool-sapphire">Free in-app calling to your ride host or co-riders.</Check>
                <Check className="text-brand-bikepool-sapphire">Instant chat for quick pickup coordination.</Check>
                <Check className="text-brand-bikepool-sapphire">Your private phone number stays confidential.</Check>
              </ul>
            </Reveal>
          </div>
          <Reveal className="lg:col-span-6" delay={0.1}>
            <div className="relative mx-auto max-w-md" aria-hidden="true">
              <div className="absolute -inset-6 rounded-[2rem] bg-brand-bikepool/10 blur-3xl" />
              <div className="relative rounded-3xl border border-white/10 bg-brand-dark-card/90 p-5 shadow-card">
                <div className="flex items-center justify-between border-b border-white/[0.06] pb-4">
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-full bg-brand-gold-500/20 font-display font-bold text-brand-gold-400">
                      R
                    </span>
                    <div>
                      <div className="text-sm font-bold text-white">Your ride host</div>
                      <div className="text-xs font-semibold text-emerald-400">Verified host</div>
                    </div>
                  </div>
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-brand-bikepool/20 text-brand-bikepool-sapphire">
                    <PhoneCall className="h-4 w-4" />
                  </span>
                </div>
                <div className="space-y-2.5 pt-4 text-sm">
                  <div className="w-fit max-w-[80%] rounded-2xl rounded-bl-md bg-white/[0.06] px-4 py-2.5 text-slate-300">
                    I’m near Ameerpet pillar 1045, white Honda Activa.
                  </div>
                  <div className="ml-auto w-fit max-w-[80%] rounded-2xl rounded-br-md bg-brand-gold-500/15 px-4 py-2.5 text-brand-gold-100">
                    Walking over now 👋
                  </div>
                  <div className="flex items-center gap-2 pt-2 text-xs text-slate-500">
                    <MessageSquare className="h-3.5 w-3.5" />
                    Numbers hidden on both sides
                  </div>
                </div>
              </div>
              <p className="relative mt-3 text-center text-[11px] text-slate-500">Illustration of the in-app chat</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* Stranger meetups & trips                                           */}
      {/* ------------------------------------------------------------------ */}
      <section aria-labelledby="meetups-heading" className="section border-t border-white/[0.06]">
        <div className="container-x">
          <SectionHeading
            id="meetups-heading"
            eyebrow="City hangouts & networking"
            title="Stranger Meetups: beyond the daily commute"
            description="SharingWala doesn’t stop when the workday ends. Verified members can organise or join local meetups in their neighbourhood — coffee conversations, badminton doubles, developer chats, board-game evenings and night food walks."
          />

          <StaggerGroup className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-6">
            {meetupCategories.map((m, i) => (
              <StaggerItem key={m.title} className={cn(i < 3 ? 'lg:col-span-2' : 'lg:col-span-3')}>
                <SpotlightCard className="h-full p-6">
                  <div className={cn('flex items-center gap-2 text-sm font-bold', m.tone)}>
                    <m.icon className="h-5 w-5" aria-hidden="true" />
                    <span>{m.label}</span>
                  </div>
                  <h3 className="mt-3 font-display text-lg font-bold text-white">{m.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{m.desc}</p>
                </SpotlightCard>
              </StaggerItem>
            ))}
          </StaggerGroup>

          <StaggerGroup className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
            <StaggerItem>
              <SpotlightCard className="h-full p-6 sm:p-8">
                <TileIcon icon={Compass} tone="violet" />
                <h3 className="mt-5 font-display text-2xl font-bold text-white">Stranger Mode weekend trips</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400 sm:text-base">
                  Planning a weekend road trip to Srisailam, Ananthagiri Hills or Gandikota? Post your outstation trip,
                  review traveller profiles, share fuel and toll costs, and travel with verified companions.
                </p>
                <Button href="/explore" variant="ghost" size="sm" className="-ml-3 mt-4" rightIcon={<ArrowRight className="h-4 w-4" />}>
                  Explore trips &amp; meetups
                </Button>
              </SpotlightCard>
            </StaggerItem>
            <StaggerItem>
              <SpotlightCard className="h-full p-6 sm:p-8">
                <TileIcon icon={Building2} tone="gold" />
                <h3 className="mt-5 font-display text-2xl font-bold text-white">Workplace &amp; campus communities</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400 sm:text-base">
                  Join community circles for your office building, tech park, apartment society or college, and find
                  carpools and meetups with your neighbours and colleagues.
                </p>
              </SpotlightCard>
            </StaggerItem>
          </StaggerGroup>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* Governance                                                          */}
      {/* ------------------------------------------------------------------ */}
      <section aria-labelledby="governance-heading" className="section border-t border-white/[0.06] bg-slate-950/40">
        <div className="container-x grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              id="governance-heading"
              eyebrow="Administrative governance"
              title="Strict verification & fair-price guardrails"
              description="Behind every ride and meetup, the SharingWala admin team protects the community. Host documents are verified by people, and per-kilometre price ceilings prevent surge pricing and profiteering."
            />
          </div>
          <StaggerGroup className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {governance.map((g) => (
              <StaggerItem key={g.title}>
                <SpotlightCard className="h-full p-6">
                  <g.icon className="h-6 w-6 text-brand-gold-400" aria-hidden="true" />
                  <h3 className="mt-4 font-display text-lg font-bold text-white">{g.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{g.desc}</p>
                </SpotlightCard>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <CtaBand
        title="Ready to experience these features?"
        description="Download the free SharingWala app and connect with verified commuters on your daily route — and for weekend city meetups."
        secondary={{ label: 'How it works', href: '/how-it-works' }}
      />
    </div>
  );
}

import React from 'react';
import type { Metadata } from 'next';
import {
  ShieldCheck,
  Target,
  Eye,
  Heart,
  Lock,
  Leaf,
  Smartphone,
  ArrowRight,
  CheckCircle2,
  Users,
  Scale,
  UserRoundCheck,
  Ban,
  Activity,
} from 'lucide-react';

import { PageHeader } from '@/components/layout/PageHeader';
import { Button } from '@/components/ui/Button';
import { SpotlightCard } from '@/components/motion/SpotlightCard';
import { Reveal, StaggerGroup, StaggerItem } from '@/components/motion/Reveal';
import Link from 'next/link';
import { SectionHeading } from '@/components/sections/fh-SectionHeading';
import { CtaBand } from '@/components/sections/fh-CtaBand';
import { SITE_CONFIG } from '@/lib/constants';
import { JsonLd } from '@/components/seo/JsonLd';

export const metadata: Metadata = {
  title: 'About Us | Our Story, Mission & Community Values',
  description:
    'Learn how SharingWala (Share2Go) transforms daily workplace commutes through verified peer-to-peer carpooling, reduced carbon emissions, and safety innovation.',
  alternates: {
    canonical: '/about',
  },
  keywords: [
    'about SharingWala',
    'workplace carpooling mission',
    'eco-friendly commuting India',
    'peer-to-peer ride sharing startup',
    'urban congestion solution Hyderabad',
  ],
  openGraph: {
    title: `About Us | ${SITE_CONFIG.name} Mission & Community`,
    description:
      'Learn how SharingWala transforms daily workplace commutes through verified peer-to-peer carpooling.',
    url: `https://${SITE_CONFIG.domain}/about`,
    siteName: SITE_CONFIG.name,
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'About SharingWala' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `About Us | ${SITE_CONFIG.name}`,
    description: 'Transforming daily workplace commutes across India.',
    images: ['/twitter-image'],
  },
};

const breadcrumbsData = [
  { name: 'Home', url: '/' },
  { name: 'About Us', url: '/about' },
];

const differences = [
  {
    icon: ShieldCheck,
    tone: 'text-brand-gold-500',
    title: 'Admin KYC verification',
    desc: 'Hosts must submit valid government driving credentials and vehicle registration documents before approval.',
  },
  {
    icon: Lock,
    tone: 'text-brand-carpool-emerald',
    title: 'Phone number privacy',
    desc: 'Coordinate pickups via in-app chat and calling without revealing your personal phone number.',
  },
  {
    icon: Heart,
    tone: 'text-rose-400',
    title: 'Hardware Shake-to-SOS safety',
    desc: 'Accelerometer motion detection sends your emergency GPS location to trusted contacts.',
  },
];

const principles = [
  {
    icon: Target,
    ring: 'border-brand-gold-500/30 bg-brand-gold-500/10 text-brand-gold-400',
    title: 'Our mission',
    desc: 'To eliminate single-occupancy vehicle waste and turn daily workplace commuting into an affordable, safe and collaborative experience for every verified professional.',
  },
  {
    icon: Eye,
    ring: 'border-brand-carpool/30 bg-brand-carpool/10 text-brand-carpool-emerald',
    title: 'Our vision',
    desc: 'Tech cities that breathe cleaner air, with far less congestion — where commuters travel with trusted colleagues instead of stressful solo drives.',
  },
  {
    icon: Leaf,
    ring: 'border-brand-bikepool/30 bg-brand-bikepool/10 text-brand-bikepool-sapphire',
    title: 'Our values',
    desc: 'Safety first, complete cost transparency, unwavering user privacy, and respect for the environment in every kilometre shared.',
  },
];

const commitments = [
  { icon: ShieldCheck, title: 'Every host is verified', desc: 'Driving licence and vehicle RC are reviewed by our admin team before anyone can offer a seat.' },
  { icon: Activity, title: 'Shake SOS on every trip', desc: 'An emergency shake alerts your trusted contacts with your live location and reaches our incident desk.' },
  { icon: Lock, title: 'Your number stays yours', desc: 'All pickup coordination happens through in-app chat and calls.' },
  { icon: UserRoundCheck, title: 'Women-only option', desc: 'Women can choose to match only with verified women riders and hosts.' },
  { icon: Scale, title: 'Fair, capped cost sharing', desc: 'Per-kilometre ceilings keep rides non-commercial — no surge, no profit margins.' },
  { icon: Ban, title: 'Zero tolerance', desc: 'Members who break our community guidelines are removed from the platform.' },
];

export default function AboutPage() {
  return (
    <div>
      <JsonLd type="Breadcrumbs" data={breadcrumbsData} />
      <PageHeader
        badge="About SharingWala"
        title="Transforming daily workplace commuting"
        description="We are building a trusted, community-powered network of verified working professionals who share rides, cut fuel expenses and reclaim hours lost in gridlock."
        breadcrumbs={[{ label: 'About Us' }]}
      >
        <Button href="/download" leftIcon={<Smartphone className="h-4 w-4" />}>
          Get the app
        </Button>
        <Button href="/community-guidelines" variant="secondary" rightIcon={<ArrowRight className="h-4 w-4" />}>
          Community guidelines
        </Button>
      </PageHeader>

      {/* Story */}
      <section aria-labelledby="story-heading" className="section">
        <div className="container-x grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <SectionHeading
              id="story-heading"
              eyebrow="Our origin story"
              title={
                <>
                  Why we built <span className="text-gradient-gold">SharingWala</span>
                </>
              }
            />
            <Reveal delay={0.15}>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-300">
                <p>
                  Every morning, countless professionals drive alone through choked IT corridors — stuck in gridlock,
                  paying rising petrol prices and arriving at work already exhausted. At the same time, co-workers and
                  neighbours search for reliable, affordable transport, at the mercy of surge cab fares.
                </p>
                <p className="text-slate-400">
                  SharingWala was conceived with a clear, honest mandate: enable verified working peers travelling in the
                  same direction to share empty seats. Not as commercial taxi drivers, but as responsible community peers
                  sharing direct fuel and toll expenses.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.22}>
              <div className="mt-7 flex flex-wrap gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-brand-gold-500/30 bg-brand-gold-500/10 px-4 py-2 text-sm font-bold text-white">
                  <CheckCircle2 className="h-4 w-4 text-brand-gold-500" aria-hidden="true" />
                  Zero commercial surge
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-brand-carpool/30 bg-brand-carpool/10 px-4 py-2 text-sm font-bold text-white">
                  <CheckCircle2 className="h-4 w-4 text-brand-carpool-emerald" aria-hidden="true" />
                  Verified commuter trust
                </span>
              </div>
            </Reveal>
          </div>

          <Reveal className="lg:col-span-6" delay={0.1}>
            <SpotlightCard className="relative overflow-hidden p-6 sm:p-9">
              <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-brand-gold-500/10 blur-3xl" aria-hidden="true" />
              <h3 className="font-display text-2xl font-bold text-white">What makes SharingWala different?</h3>
              <div className="relative mt-6 pl-9">
                {/* Brand route: dotted line between two stops */}
                <span aria-hidden="true" className="absolute bottom-2 left-[11px] top-2 border-l-2 border-dashed border-brand-gold-500/50" />
                <span aria-hidden="true" className="absolute left-[5px] top-1 h-3.5 w-3.5 rounded-full border-[3px] border-brand-gold-500 bg-brand-dark-bg" />
                <span aria-hidden="true" className="absolute bottom-1 left-[5px] h-3.5 w-3.5 rounded-full bg-brand-gold-500" />
                <ul className="space-y-6">
                  {differences.map((d) => (
                    <li key={d.title} className="flex items-start gap-3">
                      <d.icon className={`mt-0.5 h-5 w-5 flex-shrink-0 ${d.tone}`} aria-hidden="true" />
                      <div>
                        <strong className="block font-display text-base text-white">{d.title}</strong>
                        <span className="text-sm leading-relaxed text-slate-400">{d.desc}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </SpotlightCard>
          </Reveal>
        </div>
      </section>

      {/* Mission, vision & values */}
      <section aria-labelledby="principles-heading" className="section border-t border-white/[0.06] bg-slate-950/40">
        <div className="container-x">
          <SectionHeading
            id="principles-heading"
            align="center"
            eyebrow="Guiding principles"
            title="Our mission, vision & core values"
          />
          <StaggerGroup className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
            {principles.map((p) => (
              <StaggerItem key={p.title}>
                <SpotlightCard className="h-full p-6 sm:p-8">
                  <span className={`grid h-12 w-12 place-items-center rounded-xl border ${p.ring}`}>
                    <p.icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-bold text-white">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400 sm:text-base">{p.desc}</p>
                </SpotlightCard>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Safety commitments */}
      <section aria-labelledby="commitments-heading" className="section border-t border-white/[0.06]">
        <div className="container-x">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionHeading
                id="commitments-heading"
                eyebrow="Our safety commitments"
                title="Promises we build into the product"
                description="These aren’t marketing lines — they are rules the app and our admin team enforce on every ride and meetup."
              />
              <Reveal delay={0.15}>
                <div className="mt-8 flex items-center gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.03] p-4 text-sm text-slate-400">
                  <Users className="h-5 w-5 flex-shrink-0 text-brand-gold-400" aria-hidden="true" />
                  <span>
                    Questions about safety? Visit{' '}
                    <Link href="/support" className="font-semibold text-brand-gold-400 underline-offset-4 hover:underline">
                      Help &amp; Support
                    </Link>
                    .
                  </span>
                </div>
              </Reveal>
            </div>
            <StaggerGroup className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8">
              {commitments.map((c) => (
                <StaggerItem key={c.title}>
                  <SpotlightCard className="flex h-full items-start gap-4 p-5 sm:p-6">
                    <span className="grid h-11 w-11 flex-shrink-0 place-items-center rounded-xl border border-brand-gold-500/30 bg-brand-gold-500/10">
                      <c.icon className="h-5 w-5 text-brand-gold-400" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-bold text-white">{c.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-400">{c.desc}</p>
                    </div>
                  </SpotlightCard>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </div>
      </section>

      <CtaBand
        title="Join the SharingWala movement"
        description="Whether you drive a car or ride a two-wheeler, share empty seats and make your daily commute affordable and enjoyable."
        secondary={{ label: 'How it works', href: '/how-it-works' }}
      />
    </div>
  );
}

import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  BadgeCheck,
  BellRing,
  Bike,
  Car,
  Check,
  EyeOff,
  Lock,
  MapPin,
  Mic,
  Siren,
  Smartphone,
  Vibrate,
  Wallet,
} from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { JsonLd } from '@/components/seo/JsonLd';
import { SITE_CONFIG } from '@/lib/constants';
import { Reveal, StaggerGroup, StaggerItem } from '@/components/motion/Reveal';
import { SpotlightCard } from '@/components/motion/SpotlightCard';
import { SectionHeading } from '@/components/sections/ed-SectionHeading';
import { StoreButtons } from '@/components/sections/ed-StoreButtons';

export const metadata: Metadata = {
  title: 'Download SharingWala App | Android & iOS Mobile Application',
  description:
    'Download the official SharingWala mobile app for Android and iOS. Experience verified workplace carpooling, bikepooling, and Shake SOS emergency safety.',
  alternates: {
    canonical: '/download',
  },
  keywords: [
    'download SharingWala app',
    'carpool app download Android',
    'iOS carpooling app India',
    'SharingWala APK download',
    'bikepool app free download',
  ],
  openGraph: {
    title: `Download Free Mobile App | ${SITE_CONFIG.name}`,
    description:
      'Download SharingWala for Android and iOS. Verified daily carpool and bikepool with Shake SOS protection.',
    url: `https://${SITE_CONFIG.domain}/download`,
    siteName: SITE_CONFIG.name,
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Download SharingWala App' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Download Free Mobile App | ${SITE_CONFIG.name}`,
    description: 'Download SharingWala for Android and iOS.',
    images: ['/twitter-image'],
  },
};

const breadcrumbsData = [
  { name: 'Home', url: '/' },
  { name: 'Download Application', url: '/download' },
];

const included = [
  { icon: Car, text: 'Carpool — offer or find seats on your daily route' },
  { icon: Bike, text: 'Bikepool — quick, low-cost rides for one' },
  { icon: BadgeCheck, text: 'Drivers verified by our team (licence & vehicle)' },
  { icon: EyeOff, text: 'In-app chat and calls — your number stays private' },
  { icon: Vibrate, text: 'Shake to open SOS and share your live location with trusted contacts' },
  { icon: Wallet, text: 'Fair fuel cost-sharing — no surge pricing' },
];

const steps = [
  { title: 'Install the app', text: 'Free on Google Play and the App Store.' },
  { title: 'Sign in with your phone', text: 'A one-time code verifies your number.' },
  { title: 'Set up your profile', text: 'Add your photo, usual route and timings.' },
  { title: 'Find or offer a ride', text: 'Drivers add their licence & vehicle for approval.' },
];

const permissions = [
  {
    icon: MapPin,
    title: 'Location',
    text: 'Used while you search for rides and during a trip, to show routes and share live location in an emergency.',
  },
  {
    icon: Siren,
    title: 'Motion sensors',
    text: 'Used only by Shake-to-SOS to detect a strong shake in an emergency.',
  },
  {
    icon: Mic,
    title: 'Microphone',
    text: 'Used only when you make or answer an in-app call.',
  },
  {
    icon: BellRing,
    title: 'Notifications',
    text: 'Ride confirmations, messages and incoming calls — you can turn them off any time.',
  },
];

export default function DownloadPage() {
  return (
    <div>
      <JsonLd type="Breadcrumbs" data={breadcrumbsData} />
      <JsonLd type="SoftwareApplication" />
      <PageHeader
        badge="Get the app"
        title="Download SharingWala for Android & iOS"
        description="Everything happens in the app — finding rides, verified profiles, private chat and calls, and Shake-to-SOS safety. It's free."
        breadcrumbs={[{ label: 'Download' }]}
      >
        <StoreButtons className="justify-center" />
      </PageHeader>

      {/* What's included */}
      <section className="section container-x">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              align="left"
              eyebrow="What you get"
              title="One app for every shared journey"
              description="Free to download. Drivers and riders simply share the actual fuel and toll costs of each trip."
            />
            <StaggerGroup className="mt-8 space-y-3">
              {included.map((item) => {
                const Icon = item.icon;
                return (
                  <StaggerItem key={item.text} className="flex items-center gap-4 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4">
                    <span className="grid h-10 w-10 flex-shrink-0 place-items-center rounded-xl bg-brand-gold-500/15 text-brand-gold-400">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="text-sm text-slate-200 sm:text-base">{item.text}</span>
                  </StaggerItem>
                );
              })}
            </StaggerGroup>
          </div>

          {/* Setup steps */}
          <Reveal delay={0.1}>
            <div className="relative overflow-hidden rounded-[2rem] border border-white/[0.08] bg-gradient-to-br from-brand-dark-card to-[#0B0F17] p-6 shadow-card sm:p-10">
              <div className="aurora opacity-50" aria-hidden="true" />
              <div className="relative">
                <div className="flex items-center gap-3">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-gold-500 text-slate-950">
                    <Smartphone className="h-6 w-6" />
                  </span>
                  <div>
                    <p className="font-display text-xl font-extrabold text-white">Up and running in minutes</p>
                    <p className="text-sm text-slate-400">Four quick steps</p>
                  </div>
                </div>
                <ol className="mt-8 space-y-0">
                  {steps.map((s, i) => (
                    <li key={s.title} className="relative flex gap-4 pb-7 last:pb-0">
                      {i < steps.length - 1 && (
                        <span className="absolute left-[15px] top-9 h-[calc(100%-2.25rem)] w-px border-l border-dashed border-brand-gold-500/40" aria-hidden="true" />
                      )}
                      <span className="grid h-8 w-8 flex-shrink-0 place-items-center rounded-full border-2 border-brand-gold-500 bg-ink-950 font-display text-sm font-bold text-brand-gold-400">
                        {i + 1}
                      </span>
                      <div>
                        <p className="font-semibold text-white">{s.title}</p>
                        <p className="mt-0.5 text-sm text-slate-400">{s.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
                <div className="mt-10 border-t border-white/10 pt-8">
                  <StoreButtons />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Permissions transparency */}
      <section className="section border-t border-white/[0.06] bg-slate-950/40">
        <div className="container-x">
          <SectionHeading
            eyebrow="Your privacy"
            title="Why the app asks for each permission"
            description="We only ask for what a feature needs, and only use it for that feature."
          />
          <StaggerGroup className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {permissions.map((p) => {
              const Icon = p.icon;
              return (
                <StaggerItem key={p.title}>
                  <SpotlightCard className="h-full p-6">
                    <Icon className="h-6 w-6 text-brand-gold-400" />
                    <h3 className="mt-4 font-display text-lg font-bold text-white">{p.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">{p.text}</p>
                  </SpotlightCard>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
          <Reveal className="mt-8 flex items-center justify-center gap-2 text-center text-sm text-slate-500">
            <Lock className="h-4 w-4" />
            Read the full details in our{' '}
            <Link href="/privacy" className="text-brand-gold-400 underline-offset-4 hover:underline">
              Privacy Policy
            </Link>
            .
          </Reveal>
        </div>
      </section>

      <section className="section container-x">
        <Reveal className="mx-auto flex max-w-xl flex-col items-center text-center">
          <Check className="h-10 w-10 rounded-full bg-emerald-500/15 p-2 text-emerald-400" />
          <h2 className="mt-5 font-display text-3xl font-extrabold text-white">Ready for a better commute?</h2>
          <p className="mt-3 text-slate-400">Download SharingWala and share your next ride.</p>
          <StoreButtons className="mt-8 justify-center" />
        </Reveal>
      </section>
    </div>
  );
}

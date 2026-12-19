import { gallerySummary } from '@/lib/publicPlanner';
import {DestinationGallery} from '@/components/trip/DestinationGallery';
import React from 'react';
import type { Metadata } from 'next';
import {
  ArrowRight,
  BadgeCheck,
  Car,
  CalendarDays,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Smartphone,
  UsersRound,
  Siren,
  EyeOff,
  Mountain,
  Waves,
  Landmark,
} from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Button } from '@/components/ui/Button';
import { JsonLd } from '@/components/seo/JsonLd';
import { SITE_CONFIG } from '@/lib/constants';
import { getPublicStats } from '@/lib/api';
import { Reveal, StaggerGroup, StaggerItem } from '@/components/motion/Reveal';
import { SpotlightCard } from '@/components/motion/SpotlightCard';
import { RouteLine } from '@/components/motion/RouteLine';
import { SectionHeading } from '@/components/sections/ed-SectionHeading';
import { MeetupCategories } from '@/components/sections/ed-MeetupCategories';
import { LiveStats, hasLiveStats } from '@/components/sections/ed-LiveStats';

export const metadata: Metadata = {
  title: 'Explore Trips & Meetups | Workplace Corridors, Social Hangouts & Road Trips',
  description:
    'Discover popular daily carpool & bikepool routes, join verified city meetups (Coffee, Tech, Sports, Board Games, Foodies), and plan weekend getaway road trips in Hyderabad.',
  alternates: {
    canonical: '/explore',
  },
  keywords: [
    'Hyderabad carpool routes',
    'stranger meetups Hyderabad',
    'weekend tech meetups Hitech City',
    'badminton meetups Madhapur',
    'Ameerpet to Gachibowli carpool',
    'weekend road trips Hyderabad',
    'verified commuter communities',
  ],
  openGraph: {
    title: `Explore Routes, Stranger Meetups & Weekend Trips | ${SITE_CONFIG.name}`,
    description:
      'Connect with verified professionals: daily workplace corridors, weekend getaways, and local city meetups for coffee, tech, and sports.',
    url: `https://${SITE_CONFIG.domain}/explore`,
    siteName: SITE_CONFIG.name,
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Explore Trips and Meetups' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Explore Trips & Meetups | ${SITE_CONFIG.name}`,
    description: 'Daily workplace corridors, weekend getaways, and local city meetups.',
    images: ['/twitter-image'],
  },
};

const breadcrumbsData = [
  { name: 'Home', url: '/' },
  { name: 'Explore Trips & Meetups', url: '/explore' },
];

// Example routes to illustrate how commuters match — not live listings.
const exampleRoutes = [
  { from: 'Ameerpet Metro', to: 'Gachibowli / DLF', note: 'Metro-to-office last mile' },
  { from: 'Miyapur / KPHB', to: 'Cyber Towers, Hitech City', note: 'Daily IT corridor' },
  { from: 'Secunderabad', to: 'Financial District', note: 'Long cross-city commute' },
  { from: 'LB Nagar', to: 'Madhapur', note: 'East-to-west office run' },
];

const tripSteps = [
  { icon: MapPin, title: 'Post your trip', text: 'Share where you are going, the date, seats and the cost per person.' },
  { icon: UsersRound, title: 'Travellers request to join', text: 'You see each person’s verified profile before accepting.' },
  { icon: MessageCircle, title: 'Plan together in-app', text: 'Chat and call inside SharingWala — no phone numbers shared.' },
  { icon: Car, title: 'Travel & split costs', text: 'Share fuel and tolls fairly. No commercial fares or surge pricing.' },
];

const tripIdeas = [
  { icon: Mountain, title: 'Hills & nature', text: 'Weekend drives to forests, hills and campsites.' },
  { icon: Landmark, title: 'Heritage & temples', text: 'Day trips to historic towns and temples.' },
  { icon: Waves, title: 'Lakes & waterfalls', text: 'Long drives to dams, lakes and falls.' },
];

const safetyRules = [
  { icon: BadgeCheck, title: 'Verified profiles', text: 'Drivers are approved by our team after licence and vehicle checks.' },
  { icon: EyeOff, title: 'Private by default', text: 'Chat and calls happen in the app; your number stays hidden.' },
  { icon: Siren, title: 'Shake for SOS', text: 'Shake your phone to open SOS and alert your trusted contacts with your live location.' },
  { icon: ShieldCheck, title: 'Women-only option', text: 'Women can choose to travel and meet only with verified women.' },
];

export default async function ExplorePage() {
  const stats = await getPublicStats();

  return (
    <div>
      <JsonLd type="Breadcrumbs" data={breadcrumbsData} />
      <PageHeader
        badge="Explore"
        title="Commutes, meetups & weekend trips — with people you can trust"
        description="SharingWala is more than a carpool. Share your daily office ride, meet verified people over shared interests, or find company for a weekend getaway."
        breadcrumbs={[{ label: 'Explore' }]}
      >
        <Button href="/download" size="lg" leftIcon={<Smartphone className="h-5 w-5" />}>
          See what&apos;s live in the app
        </Button>
        <Button href="#meetups" variant="secondary" size="lg" rightIcon={<ArrowRight className="h-4 w-4" />}>
          Browse ideas
        </Button>
      </PageHeader>
      <DestinationGallery data={await gallerySummary()} />

      {hasLiveStats(stats) && (
        <section className="container-x pt-14">
          <LiveStats stats={stats} />
        </section>
      )}

      {/* Daily commute routes */}
      <section className="section container-x">
        <SectionHeading
          eyebrow="Daily commute"
          title="Share the ride you already take"
          description="Post your office route once and match with verified commuters heading the same way. A few typical routes in Hyderabad:"
        />
        <StaggerGroup className="mt-12 grid gap-4 sm:grid-cols-2">
          {exampleRoutes.map((r) => (
            <StaggerItem key={r.from + r.to}>
              <SpotlightCard className="flex h-full items-center gap-5 p-5 sm:p-6">
                <RouteLine vertical className="h-20 w-5 flex-shrink-0" />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">From</p>
                  <p className="truncate font-display text-lg font-bold text-white">{r.from}</p>
                  <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-slate-500">To</p>
                  <p className="truncate font-display text-lg font-bold text-white">{r.to}</p>
                </div>
                <span className="hidden rounded-full border border-white/10 px-3 py-1 text-xs text-slate-400 md:inline">{r.note}</span>
              </SpotlightCard>
            </StaggerItem>
          ))}
        </StaggerGroup>
        <Reveal className="mt-6 text-center text-sm text-slate-500">
          Examples only — open the app to see the rides available on your route today.
        </Reveal>
      </section>

      {/* Meetups by interest */}
      <section id="meetups" className="section scroll-mt-24 border-y border-white/[0.06] bg-slate-950/40">
        <div className="container-x">
          <SectionHeading
            eyebrow="Stranger meetups"
            title="Meet new people over things you love"
            description="Small, verified meetups hosted by people in your city. Pick a category to see what they look like."
          />
          <div className="mt-12">
            <MeetupCategories />
          </div>
        </div>
      </section>

      {/* Stranger trips */}
      <section className="section container-x">
        <SectionHeading
          eyebrow="Weekend trips"
          title="Find company for your next getaway"
          description="Going somewhere this weekend? Fill the empty seats with verified travellers and share the cost."
        />
        <StaggerGroup className="relative mt-12 grid gap-4 md:grid-cols-4">
          {tripSteps.map((s, i) => {
            const Icon = s.icon;
            return (
              <StaggerItem key={s.title}>
                <SpotlightCard className="h-full p-6">
                  <div className="flex items-center justify-between">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-gold-500/15 text-brand-gold-400">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-display text-3xl font-extrabold text-white/10">0{i + 1}</span>
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold text-white">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{s.text}</p>
                </SpotlightCard>
              </StaggerItem>
            );
          })}
        </StaggerGroup>

        <StaggerGroup className="mt-8 grid gap-4 sm:grid-cols-3">
          {tripIdeas.map((t) => {
            const Icon = t.icon;
            return (
              <StaggerItem key={t.title} className="flex items-start gap-4 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5">
                <Icon className="mt-0.5 h-5 w-5 flex-shrink-0 text-emerald-400" />
                <div>
                  <p className="font-semibold text-white">{t.title}</p>
                  <p className="mt-1 text-sm text-slate-400">{t.text}</p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </section>

      {/* Safety */}
      <section className="section border-t border-white/[0.06] bg-slate-950/40">
        <div className="container-x">
          <SectionHeading
            eyebrow="Safety first"
            title="Built so meeting strangers feels safe"
            description="Every trip and meetup on SharingWala runs on the same protections."
          />
          <StaggerGroup className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {safetyRules.map((r) => {
              const Icon = r.icon;
              return (
                <StaggerItem key={r.title}>
                  <SpotlightCard className="h-full p-6">
                    <Icon className="h-6 w-6 text-brand-gold-400" />
                    <h3 className="mt-4 font-display text-lg font-bold text-white">{r.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">{r.text}</p>
                  </SpotlightCard>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* CTA */}
      <section className="section container-x">
        <Reveal>
          <div className="grain relative overflow-hidden rounded-[2rem] border border-brand-gold-500/25 bg-gradient-to-br from-brand-gold-500/15 via-brand-dark-card to-brand-dark-card px-6 py-14 text-center sm:px-12">
            <div className="aurora opacity-70" aria-hidden="true" />
            <div className="relative">
              <CalendarDays className="mx-auto h-10 w-10 text-brand-gold-400" />
              <h2 className="mx-auto mt-5 max-w-2xl text-balance font-display text-3xl font-extrabold text-white sm:text-4xl">
                See today&apos;s real rides, meetups and trips
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-slate-300">
                Live listings are in the SharingWala app, where everyone is verified and chats stay private.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Button href="/download" size="lg" leftIcon={<Smartphone className="h-5 w-5" />}>
                  Download the app
                </Button>
                <Button href="/how-it-works" variant="secondary" size="lg">
                  How it works
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}

import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  Bell,
  FileText,
  Mail,
  MessageSquareText,
  Search,
  ShieldCheck,
  Siren,
  Smartphone,
  Trash2,
} from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Button } from '@/components/ui/Button';
import { JsonLd } from '@/components/seo/JsonLd';
import { SITE_CONFIG } from '@/lib/constants';
import { Reveal, StaggerGroup, StaggerItem } from '@/components/motion/Reveal';
import { SpotlightCard } from '@/components/motion/SpotlightCard';
import { SectionHeading } from '@/components/sections/ed-SectionHeading';

export const metadata: Metadata = {
  title: 'Help Center & Support | Commuter Help Guides',
  description:
    'Need help with SharingWala? Browse troubleshooting guides on mobile OTP login, driver KYC verification, Shake SOS safety triggers, and in-app calling.',
  alternates: {
    canonical: '/support',
  },
  keywords: [
    'SharingWala help center',
    'carpool support India',
    'how to fix OTP issue carpool',
    'driver KYC help SharingWala',
    'Shake SOS troubleshooting',
  ],
  openGraph: {
    title: `Help Center & Knowledge Base | ${SITE_CONFIG.name}`,
    description: 'Guides and troubleshooting on driver KYC, ride booking, Shake SOS emergency, and privacy.',
    url: `https://${SITE_CONFIG.domain}/support`,
    siteName: SITE_CONFIG.name,
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'SharingWala Support Center' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Help Center & Support | ${SITE_CONFIG.name}`,
    description: 'Guides and troubleshooting on driver KYC, ride booking, Shake SOS emergency, and privacy.',
    images: ['/twitter-image'],
  },
};

const breadcrumbsData = [
  { name: 'Home', url: '/' },
  { name: 'Help & Support', url: '/support' },
];

// Each topic links to the FAQ, pre-filtered with a search term.
const topics = [
  {
    title: 'Getting started & login',
    desc: 'Signing in with your phone, setting up your profile and switching roles.',
    icon: Smartphone,
    links: [
      { label: 'How do I sign in?', q: 'register' },
      { label: 'Switching between rider and driver', q: 'switch' },
    ],
  },
  {
    title: 'Driver verification',
    desc: 'Documents needed, review times and getting your verified badge.',
    icon: ShieldCheck,
    links: [
      { label: 'Documents required to drive', q: 'documents' },
      { label: 'How long does review take?', q: 'review' },
    ],
  },
  {
    title: 'Rides & cost-sharing',
    desc: 'How seat prices are worked out and what route match means.',
    icon: Search,
    links: [
      { label: 'How is the seat price decided?', q: 'fuel' },
      { label: 'What is route match %?', q: 'Route Match' },
    ],
  },
  {
    title: 'Safety & SOS',
    desc: 'Shake-to-SOS, trusted contacts and the women-only option.',
    icon: AlertTriangle,
    links: [
      { label: 'How Shake-to-SOS works', q: 'Shake' },
      { label: 'Women-only rides', q: 'Women' },
    ],
  },
  {
    title: 'Privacy, calls & notifications',
    desc: 'Keeping your number private and in-app calling.',
    icon: Bell,
    links: [{ label: 'Will others see my phone number?', q: 'phone number' }],
  },
  {
    title: 'Legal & your account',
    desc: 'Carpooling rules in India and deleting your data.',
    icon: FileText,
    links: [{ label: 'Is carpooling legal in India?', q: 'legal' }],
  },
];

export default function SupportPage() {
  return (
    <div>
      <JsonLd type="Breadcrumbs" data={breadcrumbsData} />
      <PageHeader
        badge="Help Center"
        title="How can we help you today?"
        description="Find quick answers, or reach our support team — we're happy to help with rides, verification, safety and your account."
        breadcrumbs={[{ label: 'Help & Support' }]}
      >
        <Button href="/faq" size="lg" leftIcon={<Search className="h-5 w-5" />}>
          Search the FAQ
        </Button>
        <Button href="/contact" variant="secondary" size="lg" rightIcon={<ArrowRight className="h-4 w-4" />}>
          Contact support
        </Button>
      </PageHeader>

      {/* Emergency — always first */}
      <section className="container-x pt-14">
        <Reveal>
          <div className="flex flex-col gap-4 rounded-3xl border border-red-500/30 bg-red-500/[0.07] p-6 sm:flex-row sm:items-center sm:p-7">
            <span className="grid h-12 w-12 flex-shrink-0 place-items-center rounded-2xl bg-red-500/15 text-red-400">
              <Siren className="h-6 w-6" />
            </span>
            <div className="flex-1">
              <p className="font-display text-lg font-bold text-white">In an emergency during a ride</p>
              <p className="mt-1 text-sm text-slate-300">
                Shake your phone or tap SOS in the app to alert your trusted contacts with your live location. If you are in
                danger, call the national emergency number <strong className="text-white">112</strong> right away.
              </p>
            </div>
            <a
              href="tel:112"
              className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-red-500 px-5 font-bold text-white transition-colors hover:bg-red-400"
            >
              Call 112
            </a>
          </div>
        </Reveal>
      </section>

      {/* Topics */}
      <section className="section container-x">
        <SectionHeading eyebrow="Browse topics" title="Popular help topics" description="Tap a question to jump straight to its answer." />
        <StaggerGroup className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {topics.map((t) => {
            const Icon = t.icon;
            return (
              <StaggerItem key={t.title}>
                <SpotlightCard className="flex h-full flex-col p-6">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-gold-500/15 text-brand-gold-400">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-bold text-white">{t.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{t.desc}</p>
                  <ul className="mt-5 space-y-1 border-t border-white/[0.06] pt-4">
                    {t.links.map((l) => (
                      <li key={l.label}>
                        <Link
                          href={`/faq?q=${encodeURIComponent(l.q)}`}
                          className="group flex min-h-[44px] items-center justify-between gap-3 rounded-lg px-2 text-sm font-medium text-slate-200 transition-colors hover:bg-white/[0.04] hover:text-brand-gold-300"
                        >
                          {l.label}
                          <ArrowRight className="h-4 w-4 flex-shrink-0 text-slate-600 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-brand-gold-400" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </section>

      {/* Channels */}
      <section className="section border-t border-white/[0.06] bg-slate-950/40">
        <div className="container-x">
          <SectionHeading eyebrow="Talk to us" title="Still need help?" description="Choose the way that suits you best." />
          <StaggerGroup className="mt-12 grid gap-4 md:grid-cols-3">
            <StaggerItem>
              <Link href="/contact" className="block h-full">
                <SpotlightCard className="h-full p-6">
                  <MessageSquareText className="h-6 w-6 text-brand-gold-400" />
                  <h3 className="mt-4 font-display text-lg font-bold text-white">Send us a message</h3>
                  <p className="mt-2 text-sm text-slate-400">Use the contact form — you&apos;ll get a reference number for your request.</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-gold-400">
                    Open contact form <ArrowRight className="h-4 w-4" />
                  </span>
                </SpotlightCard>
              </Link>
            </StaggerItem>
            <StaggerItem>
              <a href={`mailto:${SITE_CONFIG.supportEmail}`} className="block h-full">
                <SpotlightCard className="h-full p-6">
                  <Mail className="h-6 w-6 text-brand-gold-400" />
                  <h3 className="mt-4 font-display text-lg font-bold text-white">Email support</h3>
                  <p className="mt-2 break-all text-sm text-slate-400">{SITE_CONFIG.supportEmail}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-gold-400">
                    Write an email <ArrowUpRight className="h-4 w-4" />
                  </span>
                </SpotlightCard>
              </a>
            </StaggerItem>
            <StaggerItem>
              <Link href="/account-deletion" className="block h-full">
                <SpotlightCard className="h-full p-6">
                  <Trash2 className="h-6 w-6 text-brand-gold-400" />
                  <h3 className="mt-4 font-display text-lg font-bold text-white">Delete your account</h3>
                  <p className="mt-2 text-sm text-slate-400">How to permanently delete your account and personal data.</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-gold-400">
                    See the steps <ArrowRight className="h-4 w-4" />
                  </span>
                </SpotlightCard>
              </Link>
            </StaggerItem>
          </StaggerGroup>
          <Reveal className="mt-8 text-center text-sm text-slate-500">
            Want to know our rules? Read the{' '}
            <Link href="/community-guidelines" className="text-brand-gold-400 underline-offset-4 hover:underline">
              community guidelines
            </Link>
            .
          </Reveal>
        </div>
      </section>
    </div>
  );
}

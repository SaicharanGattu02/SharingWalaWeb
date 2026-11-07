import React from 'react';
import type { Metadata } from 'next';
import { PageHeader } from '@/components/layout/PageHeader';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import {
  Smartphone,
  ShieldCheck,
  Search,
  MapPin,
  MessageSquare,
  Star,
  CheckCircle2,
  ArrowRight,
  Car,
  Bike,
} from 'lucide-react';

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

export default function HowItWorksPage() {
  const steps = [
    {
      step: '01',
      title: 'Quick OTP Authentication',
      desc: 'Download the app and enter your 10-digit mobile number. You receive an instant 6-digit SMS OTP. No password hassles or complex onboarding.',
      icon: <Smartphone className="w-6 h-6 text-brand-gold-500" />,
      tag: 'Fast & Secure',
    },
    {
      step: '02',
      title: 'Choose Role & Preferences',
      desc: 'Set your primary commute role as Passenger or Driver. Toggle Women-Only filters, add your office route, and choose carpool or bikepool preferences.',
      icon: <Car className="w-6 h-6 text-brand-carpool-emerald" />,
      tag: 'Customized Profiles',
    },
    {
      step: '03',
      title: 'Driver KYC Verification (For Hosts)',
      desc: 'Vehicle hosts upload their Government Driving License and RC. Our admin compliance team validates documents to award the official Gold Verified Badge.',
      icon: <ShieldCheck className="w-6 h-6 text-brand-gold-500" />,
      tag: 'Safety Verified',
    },
    {
      step: '04',
      title: 'Search or Post Empty Seats',
      desc: 'Enter your pickup & destination landmarks (e.g. Ameerpet to Gachibowli). Filter by route match %, vehicle type, and departure timings.',
      icon: <Search className="w-6 h-6 text-brand-bikepool-sapphire" />,
      tag: 'Instant Matching',
    },
    {
      step: '05',
      title: 'In-App Chat & Calling',
      desc: 'Coordinate exact pickup spots using in-app chat and free calling without sharing your phone number.',
      icon: <MessageSquare className="w-6 h-6 text-purple-400" />,
      tag: 'Privacy Protected',
    },
    {
      step: '06',
      title: 'Safe Commute & Cost Splitting',
      desc: 'Enjoy a punctual commute with Shake SOS monitoring active. Settle direct fuel contributions transparently and leave verified ratings.',
      icon: <Star className="w-6 h-6 text-brand-gold-400" />,
      tag: 'P2P Expense Sharing',
    },
  ];

  return (
    <div>
      <JsonLd type="Breadcrumbs" data={breadcrumbsData} />
      <PageHeader
        badge="User Guide"
        title="How SharingWala Works"
        description="A friction-free, 6-step journey from installing the app to sharing your first workplace commute."
        breadcrumbs={[{ label: 'How It Works' }]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-20">
        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {steps.map((s) => (
            <Card key={s.step} hoverEffect className="space-y-4 relative">
              <div className="flex items-center justify-between">
                <div className="text-3xl font-black text-brand-gold-500/20">
                  {s.step}
                </div>
                <Badge variant="slate">{s.tag}</Badge>
              </div>

              <div className="w-12 h-12 rounded-xl bg-brand-dark-surface border border-white/5 flex items-center justify-center">
                {s.icon}
              </div>

              <h3 className="text-xl font-bold text-white">{s.title}</h3>

              <p className="text-sm text-slate-400 leading-relaxed">{s.desc}</p>
            </Card>
          ))}
        </div>

        {/* Dual Mode Callout */}
        <section className="bg-brand-dark-card border border-brand-dark-border rounded-2xl p-8 sm:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <Badge variant="gold">One App, Dual Roles</Badge>
              <h2 className="text-2xl sm:text-3xl font-black text-white">
                Passenger Today, Host Tomorrow?
              </h2>
              <p className="text-sm text-slate-400 leading-relaxed">
                You never need two separate applications. A single tap switches
                your interface from &quot;Find Rides&quot; (Passenger mode) to
                &quot;Offer Ride&quot; (Host mode).
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-end">
              <Button href="/download" variant="primary" size="md" leftIcon={<Smartphone className="w-4 h-4" />}>
                Get Mobile App
              </Button>
              <Button href="/features" variant="secondary" size="md">
                View Features
              </Button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}


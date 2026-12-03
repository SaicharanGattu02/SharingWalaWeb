import React from 'react';
import type { Metadata } from 'next';
import { PageHeader } from '@/components/layout/PageHeader';
import { SpotlightCard } from '@/components/motion/SpotlightCard';
import { Reveal, StaggerGroup, StaggerItem } from '@/components/motion/Reveal';
import { Badge } from '@/components/ui/Badge';
import {
  Users,
  Clock,
  ShieldAlert,
  HeartHandshake,
  VolumeX,
  Sparkles,
} from 'lucide-react';

import { SITE_CONFIG } from '@/lib/constants';
import { JsonLd } from '@/components/seo/JsonLd';

export const metadata: Metadata = {
  title: 'Community Guidelines | Commuter Etiquette & Standards',
  description:
    'Core conduct guidelines and safety etiquette expected of all verified SharingWala passengers and drivers: punctuality, zero harassment, and vehicle hygiene.',
  alternates: {
    canonical: '/community-guidelines',
  },
  keywords: [
    'carpool etiquette',
    'SharingWala community standards',
    'passenger conduct carpool',
    'zero harassment policy ride sharing',
  ],
  openGraph: {
    title: `Community Guidelines | ${SITE_CONFIG.name}`,
    description: 'Etiquette and conduct standards expected of all verified passengers and drivers.',
    url: `https://${SITE_CONFIG.domain}/community-guidelines`,
    siteName: SITE_CONFIG.name,
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Community Guidelines' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Community Guidelines | ${SITE_CONFIG.name}`,
    description: 'Commuter etiquette and conduct standards.',
    images: ['/twitter-image'],
  },
};

const breadcrumbsData = [
  { name: 'Home', url: '/' },
  { name: 'Community Guidelines', url: '/community-guidelines' },
];

export default function CommunityGuidelinesPage() {
  const guidelines = [
    {
      title: 'Punctuality & Reliability',
      desc: 'Be at your chosen pickup point at least 3 minutes before scheduled departure. Notify co-riders immediately via in-app chat if facing unexpected delays.',
      icon: <Clock className="w-6 h-6 text-brand-gold-500" />,
    },
    {
      title: 'Zero Tolerance for Harassment',
      desc: 'Harassment, hate speech, inappropriate commentary, or unsolicited physical contact results in an immediate permanent ban and referral to local authorities.',
      icon: <ShieldAlert className="w-6 h-6 text-red-400" />,
    },
    {
      title: 'Cleanliness & Vehicle Respect',
      desc: 'Treat your host’s personal vehicle with care. No smoking, vaping, or consuming pungent food inside carpools without explicit host permission.',
      icon: <Sparkles className="w-6 h-6 text-brand-carpool-emerald" />,
    },
    {
      title: 'Privacy & Mutual Respect',
      desc: 'Never insist on exchanging personal phone numbers or social handles. Respect fellow commuters who prefer quiet time during early morning rides.',
      icon: <VolumeX className="w-6 h-6 text-brand-bikepool-sapphire" />,
    },
    {
      title: 'Safety Compliance',
      desc: 'Helmets are mandatory for both rider and pillion on all bikepool trips. Seatbelts are mandatory for all carpool occupants at all times.',
      icon: <HeartHandshake className="w-6 h-6 text-brand-gold-400" />,
    },
    {
      title: 'Honest Community Reviews',
      desc: 'Leave fair, constructive ratings after every trip to help our compliance desk maintain a high-trust network of working professionals.',
      icon: <Users className="w-6 h-6 text-brand-gold-400" />,
    },
  ];

  return (
    <div>
      <JsonLd type="Breadcrumbs" data={breadcrumbsData} />
      <PageHeader
        badge="Community Standards"
        title="SharingWala Community Guidelines"
        description="Our community thrives on trust, punctuality, and mutual respect. These guidelines outline the shared standards expected of every member."
        breadcrumbs={[{ label: 'Community Guidelines' }]}
      />

      <div className="container-x section space-y-16">
        <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {guidelines.map((g, i) => (
            <StaggerItem key={i}>
            <SpotlightCard className="h-full space-y-4 p-6 sm:p-7">
              <div className="w-12 h-12 rounded-xl bg-brand-gold-500/10 border border-brand-gold-500/20 flex items-center justify-center">
                {g.icon}
              </div>
              <h3 className="font-display text-xl font-bold text-white">{g.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{g.desc}</p>
            </SpotlightCard>
            </StaggerItem>
          ))}
        </StaggerGroup>

        {/* Reporting Process */}
        <Reveal className="rounded-2xl border border-brand-gold-500/25 bg-gradient-to-br from-brand-gold-500/[0.08] to-brand-dark-card p-6 sm:p-8 space-y-4">
          <h3 className="font-display text-2xl font-bold text-white">How to Report an Incident</h3>
          <p className="text-sm text-slate-300 leading-relaxed">
            If a fellow commuter violates these community guidelines, report the
            incident immediately inside the app under <strong>My Rides ➔ Report Issue</strong>{' '}
            or write directly to{' '}
            <a href="mailto:support@sharingwala.com" className="text-brand-gold-400 underline">
              support@sharingwala.com
            </a>
            . Our compliance team investigates all reports within 12 hours.
          </p>
        </Reveal>
      </div>
    </div>
  );
}


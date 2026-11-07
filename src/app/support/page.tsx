import React from 'react';
import type { Metadata } from 'next';
import { PageHeader } from '@/components/layout/PageHeader';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import {
  HelpCircle,
  ShieldCheck,
  Smartphone,
  CreditCard,
  Bell,
  Search,
  MessageCircle,
  FileText,
  AlertTriangle,
  ArrowRight,
} from 'lucide-react';
import Link from 'next/link';
import { SITE_CONFIG } from '@/lib/constants';
import { JsonLd } from '@/components/seo/JsonLd';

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
    description:
      'Guides and troubleshooting on driver KYC, ride booking, Shake SOS emergency, and privacy.',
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

export default function SupportPage() {
  const categories = [
    {
      title: 'Getting Started & Login',
      desc: 'Account setup, mobile OTP verification, and basic profile configuration.',
      icon: <Smartphone className="w-6 h-6 text-brand-gold-500" />,
      articles: [
        'How do I log in with mobile OTP?',
        'Setting up your work email and home landmark',
        'Switching between passenger and driver roles',
      ],
    },
    {
      title: 'Driver KYC & Vehicle Approval',
      desc: 'Submitting driving licenses, RC documents, and earning the Gold Verified badge.',
      icon: <ShieldCheck className="w-6 h-6 text-brand-carpool-emerald" />,
      articles: [
        'Required documents for driver verification',
        'How long does manual KYC review take?',
        'What to do if your verification is rejected',
      ],
    },
    {
      title: 'Ride Booking & Cost Sharing',
      desc: 'Searching rides, understanding match percentages, and sharing fuel costs.',
      icon: <Search className="w-6 h-6 text-brand-bikepool-sapphire" />,
      articles: [
        'How is route match percentage calculated?',
        'How direct fuel contributions are determined',
        'Can I cancel a booked seat before departure?',
      ],
    },
    {
      title: 'Safety, SOS & Trusted Contacts',
      desc: 'Setting emergency contacts, accelerometer Shake SOS, and women-only filters.',
      icon: <AlertTriangle className="w-6 h-6 text-red-400" />,
      articles: [
        'How to test and configure Shake SOS sensitivity',
        'Adding up to 5 emergency trusted contacts',
        'How Women-Only commute filters protect female riders',
      ],
    },
    {
      title: 'Notifications & Calling',
      desc: 'Resolving push alerts and in-app calling.',
      icon: <Bell className="w-6 h-6 text-purple-400" />,
      articles: [
        'Why am I not receiving ride push notifications?',
        'Microphone permissions for in-app voice calls',
        'Managing categorical notification preferences',
      ],
    },
    {
      title: 'Legal, Terms & Account Deletion',
      desc: 'Non-commercial carpool regulations and permanent profile deletion.',
      icon: <FileText className="w-6 h-6 text-slate-400" />,
      articles: [
        'Is peer-to-peer carpooling legal in India?',
        'How to request account and personal data deletion',
        'Community guidelines and anti-harassment policy',
      ],
    },
  ];

  return (
    <div>
      <JsonLd type="Breadcrumbs" data={breadcrumbsData} />
      <PageHeader
        badge="Support Knowledgebase"
        title="SharingWala Help Center"
        description="Search official guides, step-by-step walkthroughs, and solutions to frequently encountered questions."
        breadcrumbs={[{ label: 'Help & Support' }]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-16">
        {/* Category Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((cat, idx) => (
            <Card key={idx} hoverEffect className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-brand-dark-surface border border-white/5 flex items-center justify-center">
                {cat.icon}
              </div>
              <h3 className="text-xl font-bold text-white">{cat.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{cat.desc}</p>
              <ul className="space-y-2 pt-2 border-t border-white/5 text-xs text-slate-300">
                {cat.articles.map((art, aIdx) => (
                  <li key={aIdx} className="hover:text-brand-gold-400 transition-colors flex items-center gap-1.5 cursor-pointer">
                    <ArrowRight className="w-3 h-3 text-brand-gold-500/70" />
                    <span>{art}</span>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>

        {/* Still Need Assistance Banner */}
        <section className="bg-brand-dark-card border border-brand-dark-border rounded-2xl p-8 sm:p-12 text-center space-y-6">
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            Can&apos;t Find What You&apos;re Looking For?
          </h2>
          <p className="text-sm text-slate-400 max-w-lg mx-auto">
            Our support desk is on standby to assist with verification queries,
            route feedback, or urgent safety matters.
          </p>
          <div className="flex justify-center gap-4">
            <Button href="/contact" variant="primary" size="md">
              Submit a Support Ticket
            </Button>
            <Button href="/faq" variant="secondary" size="md">
              Browse Full FAQ
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
}


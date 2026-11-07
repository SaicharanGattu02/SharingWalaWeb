import React from 'react';
import type { Metadata } from 'next';
import { PageHeader } from '@/components/layout/PageHeader';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import {
  ShieldCheck,
  Target,
  Eye,
  Heart,
  Users,
  Car,
  Compass,
  CheckCircle2,
  Lock,
  Leaf,
  Smartphone,
} from 'lucide-react';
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

export default function AboutPage() {
  return (
    <div>
      <JsonLd type="Breadcrumbs" data={breadcrumbsData} />
      <PageHeader
        badge="About SharingWala"
        title="Transforming Daily Workplace Commuting"
        description="We are building a trusted, community-powered network of verified working professionals who share rides, slash fuel expenses, and reclaim hours wasted in gridlock."
        breadcrumbs={[{ label: 'About Us' }]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-24">
        {/* Story Section */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <Badge variant="gold">Our Origin Story</Badge>
            <h2 className="text-3xl font-black text-white tracking-tight">
              Why We Built SharingWala (Share2Go)
            </h2>
            <p className="text-slate-300 leading-relaxed text-base">
              Every morning, millions of working professionals drive alone through
              choked IT corridors—staring at gridlock, paying escalating petrol
              prices, and arriving at work already exhausted. Simultaneously,
              thousands of co-workers and neighbors search for reliable,
              affordable transportation options, held hostage by surge cab fares.
            </p>
            <p className="text-slate-400 leading-relaxed text-sm">
              SharingWala was conceived with a clear, honest mandate: To enable
              verified working peers traveling in the same direction to share
              empty vehicle seats. Not as commercial taxi drivers, but as
              responsible community peers sharing direct fuel and toll expenses.
            </p>
            <div className="pt-2 flex items-center gap-6">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-brand-gold-500" />
                <span className="text-sm font-bold text-white">
                  Zero Commercial Surge
                </span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-brand-carpool-emerald" />
                <span className="text-sm font-bold text-white">
                  Verified Commuter Trust
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="bg-brand-dark-card border border-brand-dark-border p-8 rounded-2xl relative">
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-gold-500/10 rounded-full blur-2xl pointer-events-none" />
              <h3 className="text-xl font-bold text-white mb-4">
                What Makes SharingWala Different?
              </h3>
              <ul className="space-y-4 text-sm text-slate-300">
                <li className="flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-brand-gold-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block">
                      Admin KYC Verification
                    </strong>
                    Hosts must submit valid government driving credentials and
                    vehicle registration documents before approval.
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Lock className="w-5 h-5 text-brand-carpool-emerald flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block">
                      Phone Number Privacy
                    </strong>
                    Coordinate pickups via in-app chat and calling without
                    revealing your personal phone number.
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Heart className="w-5 h-5 text-pink-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block">
                      Hardware Shake-to-SOS Safety
                    </strong>
                    Integrated accelerometer motion detection immediately dispatches
                    emergency GPS coordinates to trusted contacts.
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Mission, Vision & Values */}
        <section className="space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <Badge variant="emerald">Guiding Principles</Badge>
            <h2 className="text-3xl font-black text-white tracking-tight">
              Our Mission, Vision & Core Values
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-brand-gold-500/15 text-brand-gold-500 flex items-center justify-center">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white">Our Mission</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                To eliminate single-occupancy vehicle waste and transform daily
                workplace commuting into an affordable, safe, and collaborative
                experience for every verified professional.
              </p>
            </Card>

            <Card className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-brand-carpool/15 text-brand-carpool-emerald flex-shrink-0 flex items-center justify-center">
                <Eye className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white">Our Vision</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                A future where tech cities breathe cleaner air, traffic
                congestion is halved, and daily commuters travel with trusted
                colleagues rather than stressful solo drives.
              </p>
            </Card>

            <Card className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-brand-bikepool/15 text-brand-bikepool-sapphire flex items-center justify-center">
                <Leaf className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white">Our Values</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Safety first, complete cost-transparency, unwavering user
                privacy, and respect for environmental sustainability in every
                mile shared.
              </p>
            </Card>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-brand-dark-card border border-brand-dark-border rounded-2xl p-8 sm:p-12 text-center space-y-6">
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            Join the SharingWala Movement
          </h2>
          <p className="text-sm sm:text-base text-slate-400 max-w-xl mx-auto">
            Whether you drive a car or ride a two-wheeler, share empty seats and
            make your daily commute cost-effective and enjoyable.
          </p>
          <div className="flex justify-center">
            <Button href="/download" variant="primary" size="md" leftIcon={<Smartphone className="w-4 h-4" />}>
              Download Mobile App
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
}


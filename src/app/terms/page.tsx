import React from 'react';
import type { Metadata } from 'next';
import { PageHeader } from '@/components/layout/PageHeader';
import { SITE_CONFIG } from '@/lib/constants';
import { JsonLd } from '@/components/seo/JsonLd';

export const metadata: Metadata = {
  title: 'Terms & Conditions | Platform Rules & User Agreement',
  description:
    'Terms and Conditions governing the use of SharingWala (Share2Go): Non-commercial cost-sharing terms, host responsibilities, passenger obligations, and community safety.',
  alternates: {
    canonical: '/terms',
  },
  keywords: [
    'SharingWala terms and conditions',
    'carpool agreement India',
    'peer-to-peer ride sharing legal terms',
    'Share2Go user agreement',
  ],
  openGraph: {
    title: `Terms & Conditions | ${SITE_CONFIG.name}`,
    description: 'Terms governing non-commercial workplace carpooling and user guidelines.',
    url: `https://${SITE_CONFIG.domain}/terms`,
    siteName: SITE_CONFIG.name,
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Terms and Conditions' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Terms & Conditions | ${SITE_CONFIG.name}`,
    description: 'Terms governing non-commercial workplace carpooling.',
    images: ['/twitter-image'],
  },
};

const breadcrumbsData = [
  { name: 'Home', url: '/' },
  { name: 'Terms & Conditions', url: '/terms' },
];

export default function TermsPage() {
  const lastUpdated = 'November 01, 2026';

  return (
    <div>
      <JsonLd type="Breadcrumbs" data={breadcrumbsData} />
      <PageHeader
        badge="Legal Agreement"
        title="Terms & Conditions"
        description="Please read these terms carefully before accessing or using SharingWala. By registering, you agree to comply with all platform community rules."
        breadcrumbs={[{ label: 'Terms & Conditions' }]}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-slate-300 text-sm leading-relaxed space-y-10">
        <div className="p-4 rounded-xl bg-brand-dark-card border border-brand-dark-border text-xs text-slate-400">
          <strong>Last Revised:</strong> {lastUpdated} |{' '}
          <strong>Applicable Platform:</strong> SharingWala (Share2Go)
        </div>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-white">1. Nature of the Platform</h2>
          <p>
            SharingWala is an online technology intermediary platform that facilitates peer-to-peer (P2P) cost-sharing for private vehicle commutes.
          </p>
          <div className="p-4 rounded-xl bg-brand-gold-500/10 border border-brand-gold-500/30 text-xs text-brand-gold-300">
            <strong>Critical Legal Declaration:</strong> SharingWala is NOT a commercial transportation aggregator, taxi operator, stage carriage service, or common carrier. Vehicle hosts are private individuals sharing empty vehicle seats on their existing personal commutes. Financial contributions are strictly restricted to reimbursing actual fuel, wear, and toll expenses.
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-white">2. User Eligibility</h2>
          <ul className="list-disc pl-6 space-y-2 text-slate-400">
            <li>You must be at least 18 years of age to register and use SharingWala.</li>
            <li>All ride hosts must hold a valid Government Driving License, active third-party motor insurance, and a valid Vehicle Registration Certificate (RC).</li>
            <li>Users must provide accurate, non-misleading personal and vehicle information. Impersonation is strictly prohibited.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-white">3. Non-Commercial Cost Sharing Rules</h2>
          <p>
            Ride hosts agree that they will not operate their vehicles for commercial profit. The platform algorithm sets maximum per-seat contribution thresholds based on distance. Any attempt to solicit commercial fares off-platform or turn personal commutes into commercial taxi services will result in immediate and permanent account suspension.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-white">4. User Code of Conduct</h2>
          <p>All members of the community agree to:</p>
          <ul className="list-disc pl-6 space-y-1.5 text-slate-400">
            <li>Arrive on time at designated pickup points.</li>
            <li>Refrain from verbal abuse, harassment, discrimination, or inappropriate behavior.</li>
            <li>Refrain from carrying contraband, hazardous materials, or illegal substances.</li>
            <li>Maintain zero tolerance for driving under the influence of alcohol or drugs.</li>
            <li>Adhere to all traffic safety laws, speed limits, and mandatory seatbelt/helmet requirements.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-white">5. Limitation of Liability</h2>
          <p>
            SharingWala provides matching software as an intermediary. While we enforce mandatory KYC and hardware Shake SOS capabilities, SharingWala does not own vehicles, employ drivers, or supervise active road operations.
          </p>
          <p className="text-slate-400">
            To the maximum extent permitted by applicable law, SharingWala and its officers, directors, and affiliates shall not be liable for any direct, indirect, incidental, or consequential damages resulting from traffic accidents, vehicle breakdowns, delays, personal disputes, or loss of personal property during a ride.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-white">6. Governing Law & Dispute Resolution</h2>
          <p>
            These Terms shall be governed by and construed in accordance with the laws of the Republic of India. Any legal dispute, controversy, or claim arising out of or relating to these Terms shall be subject to the exclusive jurisdiction of the competent courts situated in Hyderabad, Telangana, India.
          </p>
        </section>
      </div>
    </div>
  );
}


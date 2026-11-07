import React from 'react';
import type { Metadata } from 'next';
import { PageHeader } from '@/components/layout/PageHeader';
import { SITE_CONFIG } from '@/lib/constants';
import { JsonLd } from '@/components/seo/JsonLd';

export const metadata: Metadata = {
  title: 'Carpooling Disclaimer | Legal Declarations & Intermediary Scope',
  description:
    'Legal and safety disclaimer for SharingWala: Explaining the non-commercial cost-sharing nature and intermediary scope under Motor Vehicle regulations.',
  alternates: {
    canonical: '/disclaimer',
  },
  keywords: ['carpooling disclaimer', 'non commercial carpool legal India', 'SharingWala declarations'],
  openGraph: {
    title: `Carpooling Disclaimer | ${SITE_CONFIG.name}`,
    description: 'Non-commercial declarations and platform intermediary scope.',
    url: `https://${SITE_CONFIG.domain}/disclaimer`,
    siteName: SITE_CONFIG.name,
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Disclaimer' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Carpooling Disclaimer | ${SITE_CONFIG.name}`,
    description: 'Non-commercial declarations and platform intermediary scope.',
    images: ['/twitter-image'],
  },
};

const breadcrumbsData = [
  { name: 'Home', url: '/' },
  { name: 'Carpooling Disclaimer', url: '/disclaimer' },
];

export default function DisclaimerPage() {
  return (
    <div>
      <JsonLd type="Breadcrumbs" data={breadcrumbsData} />
      <PageHeader
        badge="Legal Declarations"
        title="Carpooling & Safety Disclaimer"
        description="Please review our non-commercial declarations, personal vehicle responsibilities, and platform intermediary scope."
        breadcrumbs={[{ label: 'Disclaimer' }]}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-slate-300 text-sm leading-relaxed space-y-8">
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-white">1. Non-Commercial Status</h2>
          <p>
            SharingWala is a technology network facilitating voluntary, peer-to-peer fuel expense reimbursement between private car and two-wheeler owners and co-traveling passengers.
          </p>
          <p>
            SharingWala is not an aggregator cab company, fleet owner, transportation broker, or commercial operator. Payments exchanged between users represent proportional cost-sharing of actual direct fuel, maintenance, and toll expenses, as permitted by applicable peer-to-peer carpooling guidelines.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-white">2. Vehicle Condition & Insurance</h2>
          <p>
            Every ride host is independently responsible for ensuring that their private motor vehicle:
          </p>
          <ul className="list-disc pl-6 space-y-1.5 text-slate-400">
            <li>Is mechanically sound, serviced, and safe to operate on public roadways.</li>
            <li>Maintains an active, valid Comprehensive or Third-Party Motor Insurance policy.</li>
            <li>Possesses a valid Pollution Under Control (PUC) certificate and state registration.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-white">3. Travel Estimates & Route Timing</h2>
          <p>
            Departure times, route match percentages, and estimated arrival times provided by the platform are approximations based on real-time traffic conditions. Unforeseen traffic delays, adverse weather, or vehicle issues may alter actual travel duration. Users should plan their commutes with sufficient buffer time.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-white">4. Personal Property & Conduct</h2>
          <p>
            Passengers and hosts are solely responsible for their personal belongings, mobile phones, laptops, and luggage. SharingWala accepts no liability for items forgotten, lost, damaged, or misplaced during any shared commute.
          </p>
        </section>
      </div>
    </div>
  );
}


import React from 'react';
import type { Metadata } from 'next';
import { PageHeader } from '@/components/layout/PageHeader';
import { SITE_CONFIG } from '@/lib/constants';
import { JsonLd } from '@/components/seo/JsonLd';

export const metadata: Metadata = {
  title: 'Editorial Policy | Content Standards & Fact-Checking',
  description:
    'Editorial standards and safety verification protocols for articles, commuter advice, fuel savings benchmarks, and guides published on SharingWala.',
  alternates: {
    canonical: '/editorial-policy',
  },
  keywords: ['editorial policy', 'fact checking commuter guides', 'SharingWala content integrity'],
  openGraph: {
    title: `Editorial Policy | ${SITE_CONFIG.name}`,
    description: 'Our commitment to publishing accurate, fact-checked commuter guides and safety advice.',
    url: `https://${SITE_CONFIG.domain}/editorial-policy`,
    siteName: SITE_CONFIG.name,
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Editorial Policy' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Editorial Policy | ${SITE_CONFIG.name}`,
    description: 'Commitment to publishing accurate, fact-checked commuter guides.',
    images: ['/twitter-image'],
  },
};

const breadcrumbsData = [
  { name: 'Home', url: '/' },
  { name: 'Editorial Policy', url: '/editorial-policy' },
];

export default function EditorialPolicyPage() {
  return (
    <div>
      <JsonLd type="Breadcrumbs" data={breadcrumbsData} />
      <PageHeader
        badge="Editorial Standards"
        title="Editorial & Content Policy"
        description="Our commitment to publishing accurate, fact-checked commuter guides, fuel savings calculations, and verified road safety information."
        breadcrumbs={[{ label: 'Editorial Policy' }]}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-slate-300 text-sm leading-relaxed space-y-8">
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-white">1. Editorial Mission</h2>
          <p>
            SharingWala publishes educational guides, commuting tips, carbon reduction metrics, and road safety information to help urban commuters make informed, safe travel decisions.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-white">2. Fact-Checking & Accuracy</h2>
          <p>
            All articles, fuel cost estimators, and regulatory summaries published on our blog or resources pages undergo factual review by our transport compliance and product teams. When referencing state carpooling laws or fuel prices, we cite verified official government notifications and petroleum pricing indexes.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-white">3. Zero Sponsored Content Disguised as Editorial</h2>
          <p>
            We do not publish covert sponsored articles, paid product recommendations, or unverified commercial endorsements. Any future partnership content will be explicitly and conspicuously labeled as &quot;Sponsored&quot; or &quot;Partner Perspective&quot;.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-white">4. Corrections & Updates</h2>
          <p>
            When technological changes, application updates, or regulatory shifts occur, our team actively updates existing guides with revision timestamps. If you spot a factual discrepancy, contact our editorial team at{' '}
            <a href="mailto:editorial@sharingwala.com" className="text-brand-gold-400 underline">
              editorial@sharingwala.com
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}


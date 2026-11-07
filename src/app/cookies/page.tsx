import React from 'react';
import type { Metadata } from 'next';
import { PageHeader } from '@/components/layout/PageHeader';
import { SITE_CONFIG } from '@/lib/constants';
import { JsonLd } from '@/components/seo/JsonLd';

export const metadata: Metadata = {
  title: 'Cookie Policy | Tracking & Local Storage Practices',
  description:
    'Learn how SharingWala utilizes essential cookies, local storage, and analytical tokens to ensure seamless authentication and performance.',
  alternates: {
    canonical: '/cookies',
  },
  keywords: ['SharingWala cookie policy', 'cookies and tracking', 'local storage carpool app'],
  openGraph: {
    title: `Cookie Policy | ${SITE_CONFIG.name}`,
    description: 'Details on cookies and secure client storage utilized across SharingWala.',
    url: `https://${SITE_CONFIG.domain}/cookies`,
    siteName: SITE_CONFIG.name,
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Cookie Policy' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Cookie Policy | ${SITE_CONFIG.name}`,
    description: 'Details on cookies and secure client storage.',
    images: ['/twitter-image'],
  },
};

const breadcrumbsData = [
  { name: 'Home', url: '/' },
  { name: 'Cookie Policy', url: '/cookies' },
];

export default function CookiePolicyPage() {
  return (
    <div>
      <JsonLd type="Breadcrumbs" data={breadcrumbsData} />
      <PageHeader
        badge="Transparency"
        title="Cookie & Tracking Policy"
        description="Clear, transparent details on how cookies and secure client storage are utilized across our web application."
        breadcrumbs={[{ label: 'Cookie Policy' }]}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-slate-300 text-sm leading-relaxed space-y-8">
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-white">1. What Are Cookies?</h2>
          <p>
            Cookies are small text files placed on your computer or mobile device when you visit websites. They are widely used to maintain security, remember user preferences, and measure web performance.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-white">2. Categories of Cookies We Use</h2>
          <ul className="list-disc pl-6 space-y-3 text-slate-400">
            <li>
              <strong className="text-white">Strictly Essential Cookies:</strong> Necessary for core website functions, including security headers, CSRF tokens, and session management. These cannot be disabled without impairing platform functionality.
            </li>
            <li>
              <strong className="text-white">Preference & Theme Cookies:</strong> Remember your selected dark mode preferences and UI display settings.
            </li>
            <li>
              <strong className="text-white">Analytical & Performance Cookies:</strong> Aggregate, anonymized performance metrics (e.g. Core Web Vitals, page load speeds) that help our engineering team optimize website response times.
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-white">3. Zero Third-Party Advertising Cookies</h2>
          <p>
            SharingWala does not utilize behavioral tracking cookies, cross-site retargeting pixels, or third-party ad network tracking scripts.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-white">4. Managing Your Cookie Preferences</h2>
          <p>
            Most modern browsers allow you to modify cookie permissions, block third-party cookies, or clear stored cookies at any time through your browser settings (Chrome, Firefox, Safari, Edge).
          </p>
        </section>
      </div>
    </div>
  );
}


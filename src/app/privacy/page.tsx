import React from 'react';
import type { Metadata } from 'next';
import { PageHeader } from '@/components/layout/PageHeader';
import { SITE_CONFIG } from '@/lib/constants';
import { JsonLd } from '@/components/seo/JsonLd';

export const metadata: Metadata = {
  title: 'Privacy Policy | Data Protection & User Privacy',
  description:
    'Comprehensive Privacy Policy for SharingWala (Share2Go): Learn how personal information, location coordinates, KYC documents, and in-app communications are protected.',
  alternates: {
    canonical: '/privacy',
  },
  keywords: [
    'SharingWala privacy policy',
    'carpool data security',
    'KYC document handling',
    'location privacy ride sharing',
  ],
  openGraph: {
    title: `Privacy Policy | ${SITE_CONFIG.name}`,
    description: 'Learn how your personal information and location coordinates are protected.',
    url: `https://${SITE_CONFIG.domain}/privacy`,
    siteName: SITE_CONFIG.name,
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Privacy Policy - SharingWala' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Privacy Policy | ${SITE_CONFIG.name}`,
    description: 'Data protection and user privacy policies.',
    images: ['/twitter-image'],
  },
};

const breadcrumbsData = [
  { name: 'Home', url: '/' },
  { name: 'Privacy Policy', url: '/privacy' },
];

export default function PrivacyPolicyPage() {
  const lastUpdated = 'November 01, 2026';

  return (
    <div>
      <JsonLd type="Breadcrumbs" data={breadcrumbsData} />
      <PageHeader
        badge="Legal & Privacy"
        title="Privacy Policy"
        description="We are committed to maintaining the trust and privacy of our verified commuter community. Read how your personal data and location are safeguarded."
        breadcrumbs={[{ label: 'Privacy Policy' }]}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-slate-300 text-sm leading-relaxed space-y-10">
        <div className="p-4 rounded-xl bg-brand-dark-card border border-brand-dark-border text-xs text-slate-400">
          <strong>Effective Date:</strong> {lastUpdated} |{' '}
          <strong>Entity:</strong> {SITE_CONFIG.legalName}
        </div>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-white">1. Introduction</h2>
          <p>
            This Privacy Policy describes how {SITE_CONFIG.legalName} (&quot;SharingWala&quot;, &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) collects, uses, processes, and protects your personal data when you use the SharingWala (Share2Go) mobile application, website ({SITE_CONFIG.domain}), and associated application programming interfaces (APIs).
          </p>
          <p>
            By downloading, installing, or registering an account on SharingWala, you acknowledge that you have read and agreed to the practices outlined in this policy.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-white">2. Information We Collect</h2>
          <p>We strictly collect information necessary to deliver safe, verified carpooling and bikepooling:</p>
          <ul className="list-disc pl-6 space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">Account Credentials:</strong> Mobile phone number (used for one-time password OTP login), first name, last name, and optional workplace email address.
            </li>
            <li>
              <strong className="text-slate-200">KYC & Verification Data (For Ride Hosts):</strong> Clear scans of your valid Government-issued Driving License, Vehicle Registration Certificate (RC), vehicle details (make, model, color, registration number), and profile avatar.
            </li>
            <li>
              <strong className="text-slate-200">Location & Geolocation Data:</strong> Precise GPS coordinates accessed when you search for rides, navigate an active route, or trigger the emergency Shake SOS feature. Location is not accessed when the app is fully terminated unless an active ride navigation session is in progress.
            </li>
            <li>
              <strong className="text-slate-200">Motion & Accelerometer Sensors:</strong> High-frequency device acceleration data accessed exclusively by our native Shake SOS listener to register rapid physical shakes during emergencies.
            </li>
            <li>
              <strong className="text-slate-200">Communications:</strong> In-app chat messages and calls. Voice calls are private between users and are not recorded or stored on our servers.
            </li>
            <li>
              <strong className="text-slate-200">Emergency Contacts:</strong> Names and phone numbers of up to 5 trusted emergency contacts you designate to receive real-time SOS alerts.
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-white">3. How We Use Your Information</h2>
          <p>We process your personal information strictly for the following operational purposes:</p>
          <ul className="list-disc pl-6 space-y-1.5 text-slate-400">
            <li>To match ride hosts with co-riders based on route trajectories and match percentages.</li>
            <li>To verify driver identity, driving eligibility, and vehicle legitimacy.</li>
            <li>To broadcast emergency SOS SMS alerts and live GPS tracking to your registered trusted contacts.</li>
            <li>To maintain community ratings, trust scores, and anti-harassment safeguards.</li>
            <li>To enforce non-commercial peer-to-peer fuel cost-sharing compliance.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-white">4. Zero Sale of Personal Data</h2>
          <p>
            SharingWala does not sell, rent, monetize, or trade your personal information, phone numbers, or travel history to third-party advertisers, data brokers, or marketing networks under any circumstances.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-white">5. Third-Party Services & Infrastructure</h2>
          <p>We utilize trusted cloud and infrastructure providers who process data strictly under confidentiality agreements:</p>
          <ul className="list-disc pl-6 space-y-1.5 text-slate-400">
            <li><strong className="text-slate-200">Firebase (Google LLC):</strong> For push notifications and crash analytics.</li>
            <li><strong className="text-slate-200">Mappls / Mapbox / Google Maps API:</strong> For mapping, polyline calculation, and geocoding.</li>
            <li><strong className="text-slate-200">Transactional SMS Gateways:</strong> For OTP verification and SOS alerts.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-white">6. Data Retention & Account Deletion</h2>
          <p>
            We retain your account profile while your account is active. You retain the right to delete your account and all associated personal data at any time directly through the app or by submitting a request via our{' '}
            <a href="/account-deletion" className="text-brand-gold-400 hover:underline">
              Account Deletion Hub
            </a>
            . Upon receiving a valid request, all personal profiles, KYC documents, and ride histories are permanently purged within 7 business days, except data required for legal tax compliance or ongoing fraud investigations.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-white">7. Privacy Grievance Officer</h2>
          <p>
            In compliance with the Information Technology Act, 2000 and the Digital Personal Data Protection Act, 2023, you may contact our designated Grievance Officer for privacy concerns:
          </p>
          <div className="p-4 rounded-xl bg-brand-dark-card border border-brand-dark-border text-xs space-y-1">
            <div><strong>Grievance Officer:</strong> Compliance & Data Privacy Desk</div>
            <div><strong>Entity:</strong> {SITE_CONFIG.legalName}</div>
            <div><strong>Email:</strong> privacy@{SITE_CONFIG.domain}</div>
            <div><strong>Helpline:</strong> {SITE_CONFIG.safetyHelpline}</div>
          </div>
        </section>
      </div>
    </div>
  );
}


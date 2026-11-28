import React from 'react';
import type { Metadata } from 'next';
import { PageHeader } from '@/components/layout/PageHeader';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import {
  Trash2,
  ShieldCheck,
  Smartphone,
  Mail,
  AlertTriangle,
  Clock,
  CheckCircle2,
} from 'lucide-react';
import { SITE_CONFIG } from '@/lib/constants';
import { JsonLd } from '@/components/seo/JsonLd';

export const metadata: Metadata = {
  title: 'Request Account Deletion | Data Erasure & Privacy Rights',
  description:
    'Step-by-step instructions on how to delete your SharingWala (Share2Go) account and permanently purge your personal and KYC verification data.',
  alternates: {
    canonical: '/account-deletion',
  },
  keywords: ['delete SharingWala account', 'account deletion request', 'purge KYC data carpool'],
  openGraph: {
    title: `Request Account Deletion | ${SITE_CONFIG.name}`,
    description: 'Permanently delete your account and personal KYC documentation.',
    url: `https://${SITE_CONFIG.domain}/account-deletion`,
    siteName: SITE_CONFIG.name,
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Account Deletion' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Request Account Deletion | ${SITE_CONFIG.name}`,
    description: 'Permanently delete your account and personal KYC data.',
    images: ['/twitter-image'],
  },
};

const breadcrumbsData = [
  { name: 'Home', url: '/' },
  { name: 'Account Deletion', url: '/account-deletion' },
];

export default function AccountDeletionPage() {
  return (
    <div>
      <JsonLd type="Breadcrumbs" data={breadcrumbsData} />
      <PageHeader
        badge="Data Privacy Rights"
        title="Account & Data Deletion Hub"
        description="We respect your right to be forgotten. Follow these clear steps to permanently delete your account and associated personal data."
        breadcrumbs={[{ label: 'Account Deletion' }]}
      />

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-8">
        {/* Method 1: In-App Deletion */}
        <section className="rounded-2xl border border-white/[0.07] bg-brand-dark-card/70 p-6 sm:p-8 shadow-card space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-brand-gold-500/15 text-brand-gold-500 flex items-center justify-center">
              <Smartphone className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
                Method 1: Instant In-App Deletion (Recommended)
              </h2>
              <div className="text-xs text-slate-400">
                Fastest way to deactivate and purge your account
              </div>
            </div>
          </div>

          <ol className="list-decimal pl-6 space-y-3 text-sm sm:text-base leading-relaxed text-slate-300 marker:font-bold marker:text-brand-gold-500">
            <li>Open the SharingWala mobile app on your Android or iOS device.</li>
            <li>Tap the <strong>Profile</strong> tab on the bottom navigation bar.</li>
            <li>Scroll down and select <strong>Settings & Privacy</strong>.</li>
            <li>Tap <strong>Delete My Account</strong>.</li>
            <li>Confirm your registered mobile phone number via a one-time OTP to prevent unauthorized erasure.</li>
            <li>Your account is immediately deactivated and queued for permanent data purging.</li>
          </ol>
        </section>

        {/* Method 2: Web / Email Request */}
        <section className="rounded-2xl border border-white/[0.07] bg-brand-dark-card/70 p-6 sm:p-8 shadow-card space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-brand-carpool/15 text-brand-carpool-emerald flex items-center justify-center">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
                Method 2: Email Data Erasure Request
              </h2>
              <div className="text-xs text-slate-400">
                If you have uninstalled the app or lost device access
              </div>
            </div>
          </div>

          <p className="text-sm text-slate-300 leading-relaxed">
            Send an email directly from your registered email address to{' '}
            <a
              href={`mailto:${SITE_CONFIG.supportEmail}?subject=Account%20Deletion%20Request`}
              className="text-brand-gold-400 underline font-semibold"
            >
              {SITE_CONFIG.supportEmail}
            </a>{' '}
            with the subject line: <strong>&quot;Account Deletion Request - [Your Mobile Number]&quot;</strong>.
          </p>

          <p className="text-xs text-slate-400 leading-relaxed">
            For security purposes, our compliance team will send a verification SMS to confirm account ownership before completing the deletion.
          </p>
        </section>

        {/* Data Purge Timeline & Retained Data */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="space-y-3">
            <div className="flex items-center gap-2 text-brand-carpool-emerald font-bold text-sm">
              <CheckCircle2 className="w-4 h-4" />
              <span>Data That Is Permanently Erased</span>
            </div>
            <ul className="list-disc pl-5 text-xs text-slate-400 space-y-1.5">
              <li>Your personal profile name, avatar, and workplace email</li>
              <li>Government Driving License & RC document scans</li>
              <li>Saved home & office routes and recurring preferences</li>
              <li>Emergency trusted contact numbers and SOS records</li>
              <li>In-app message history and chat threads</li>
            </ul>
          </Card>

          <Card className="space-y-3">
            <div className="flex items-center gap-2 text-brand-gold-400 font-bold text-sm">
              <AlertTriangle className="w-4 h-4" />
              <span>Data Retained for Legal Compliance</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              In compliance with statutory accounting, taxation, and anti-fraud regulations, anonymized financial transaction records (such as completed payment receipts and tax invoices) are securely retained for the legally mandated period before final archiving.
            </p>
          </Card>
        </div>

        <div className="p-4 rounded-xl border border-brand-gold-500/20 bg-brand-gold-500/[0.05] text-center text-xs sm:text-sm text-slate-300">
          <strong>Processing Timeline:</strong> In-app deactivations are instantaneous. Complete system data purging takes a maximum of 7 business days across all backup registries.
        </div>
      </div>
    </div>
  );
}


import React from 'react';
import type { Metadata } from 'next';
import { PageHeader } from '@/components/layout/PageHeader';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import {
  Smartphone,
  ShieldCheck,
  QrCode,
  Download,
  CheckCircle2,
  Lock,
  Zap,
  Info,
} from 'lucide-react';
import { SITE_CONFIG } from '@/lib/constants';
import { JsonLd } from '@/components/seo/JsonLd';

export const metadata: Metadata = {
  title: 'Download SharingWala App | Android & iOS Mobile Application',
  description:
    'Download the official SharingWala (Share2Go) mobile app for Android and iOS. Experience verified workplace carpooling, bikepooling, and Shake SOS emergency safety.',
  alternates: {
    canonical: '/download',
  },
  keywords: [
    'download SharingWala app',
    'carpool app download Android',
    'iOS carpooling app India',
    'Share2Go APK download',
    'bikepool app free download',
  ],
  openGraph: {
    title: `Download Free Mobile App | ${SITE_CONFIG.name}`,
    description:
      'Download SharingWala for Android and iOS. Verified daily carpool and bikepool with Shake SOS protection.',
    url: `https://${SITE_CONFIG.domain}/download`,
    siteName: SITE_CONFIG.name,
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Download SharingWala App' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Download Free Mobile App | ${SITE_CONFIG.name}`,
    description: 'Download SharingWala for Android and iOS.',
    images: ['/twitter-image'],
  },
};

const breadcrumbsData = [
  { name: 'Home', url: '/' },
  { name: 'Download Application', url: '/download' },
];

export default function DownloadPage() {
  return (
    <div>
      <JsonLd type="Breadcrumbs" data={breadcrumbsData} />
      <JsonLd type="SoftwareApplication" />
      <PageHeader
        badge="Official Mobile Client"
        title="Download SharingWala for Android & iOS"
        description="Get the full power of real-time route matching, in-app calling, and hardware Shake SOS protection in the palm of your hand."
        breadcrumbs={[{ label: 'Download App' }]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-20">
        {/* Download Hub */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <Badge variant="verified">100% Free Commuter Download</Badge>
            <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
              Start Sharing Smarter Commutes Today
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Available directly for Android smartphones on Google Play Store and
              iOS devices on the Apple App Store. Join thousands of verified
              working professionals traveling efficiently every day.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 pt-4">
              <a
                href={SITE_CONFIG.downloadUrls.android}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-6 py-3.5 rounded-xl bg-brand-gold-500 hover:bg-brand-gold-400 text-slate-950 font-black text-sm shadow-lg shadow-brand-gold-500/20 transition-all active:scale-95"
              >
                <Download className="w-5 h-5" />
                <div className="text-left">
                  <div className="text-[10px] uppercase font-bold text-slate-800 leading-none">
                    GET IT ON
                  </div>
                  <div className="text-sm font-extrabold leading-none mt-1">
                    Google Play Store
                  </div>
                </div>
              </a>

              <a
                href={SITE_CONFIG.downloadUrls.ios}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-6 py-3.5 rounded-xl bg-brand-dark-card hover:bg-brand-dark-cardHover text-white border border-brand-dark-border font-black text-sm shadow-md transition-all active:scale-95"
              >
                <Download className="w-5 h-5 text-slate-300" />
                <div className="text-left">
                  <div className="text-[10px] uppercase font-bold text-slate-400 leading-none">
                    Download on the
                  </div>
                  <div className="text-sm font-extrabold leading-none mt-1">
                    Apple App Store
                  </div>
                </div>
              </a>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4 text-xs text-slate-400 border-t border-white/5">
              <div>
                <strong className="text-white block font-semibold mb-1">
                  Android Compatibility:
                </strong>
                Android 8.0 (Oreo) or later. Package: com.sharingwala.share2go
              </div>
              <div>
                <strong className="text-white block font-semibold mb-1">
                  iOS Compatibility:
                </strong>
                iOS 14.0 or later. iPhone & iPad compatible.
              </div>
            </div>
          </div>

          {/* QR Code Presentation Box */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="bg-brand-dark-card border border-brand-dark-border p-8 rounded-2xl text-center space-y-4 max-w-sm w-full shadow-2xl relative">
              <div className="w-48 h-48 mx-auto bg-white p-4 rounded-xl flex items-center justify-center shadow-inner">
                {/* Visual SVG QR Code Graphic */}
                <div className="text-slate-900 text-center space-y-2">
                  <QrCode className="w-36 h-36 mx-auto text-slate-900" />
                </div>
              </div>
              <div className="text-sm font-bold text-white">
                Scan with Phone Camera
              </div>
              <p className="text-xs text-slate-400">
                Instantly opens the verified download link on your mobile browser.
              </p>
            </div>
          </div>
        </div>

        {/* Security & Permissions Transparency */}
        <section className="bg-brand-dark-surface p-8 sm:p-10 rounded-2xl border border-brand-dark-border space-y-6">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-brand-gold-500" />
            <h3 className="text-lg font-bold text-white">
              Why Does SharingWala Request Specific Permissions?
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-slate-400">
            <div>
              <strong className="text-white block text-sm font-bold mb-1">
                Location & GPS
              </strong>
              Required strictly during ride search and active trip navigation to
              render route polylines and broadcast live emergency tracking.
            </div>
            <div>
              <strong className="text-white block text-sm font-bold mb-1">
                Motion & Sensors
              </strong>
              Utilized strictly by the background Shake SOS listener to register
              rapid physical shakes in emergency scenarios.
            </div>
            <div>
              <strong className="text-white block text-sm font-bold mb-1">
                Microphone
              </strong>
              Only accessed when making or receiving an in-app call
              with your ride host or co-riders.
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}


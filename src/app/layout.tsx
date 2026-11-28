import type { Metadata, Viewport } from 'next';
import { Figtree, Bricolage_Grotesque } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { JsonLd } from '@/components/seo/JsonLd';
import { SITE_CONFIG } from '@/lib/constants';

// Self-hosted by Next.js: no layout shift, no external font requests.
// Figtree = body (same as the mobile app); Bricolage Grotesque = headings.
const fontSans = Figtree({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });
const fontDisplay = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-display', display: 'swap' });

export const viewport: Viewport = {
  themeColor: '#FFC107',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(`https://${SITE_CONFIG.domain}`),
  title: {
    default: `${SITE_CONFIG.name} - Smart Carpool & Bikepool for Daily Commuters`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
  applicationName: SITE_CONFIG.name,
  category: 'Transportation & Commute',
  keywords: [
    'carpool app',
    'bikepool app',
    'workplace carpooling',
    'daily office commute',
    'Hitech City carpool',
    'Hyderabad carpool',
    'Gachibowli carpool',
    'Cyber Towers commute',
    'peer-to-peer carpool',
    'verified driver carpool',
    'shake SOS safety carpool',
    'women only carpool',
    'SharingWala',
    'Share2Go',
    'eco-friendly commute India',
    'fuel cost sharing app',
  ],
  authors: [{ name: SITE_CONFIG.name, url: `https://${SITE_CONFIG.domain}` }],
  creator: SITE_CONFIG.name,
  publisher: SITE_CONFIG.legalName,
  alternates: {
    canonical: './',
    languages: {
      'en-IN': `https://${SITE_CONFIG.domain}`,
    },
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.png', type: 'image/png', sizes: '32x32' },
      { url: '/icon-192.png', type: 'image/png', sizes: '192x192' },
      { url: '/icon-512.png', type: 'image/png', sizes: '512x512' },
    ],
    apple: [
      { url: '/apple-icon.png', sizes: '180x180', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: `https://${SITE_CONFIG.domain}`,
    title: `${SITE_CONFIG.name} - Smart Workplace Carpooling & Bikepooling`,
    description: SITE_CONFIG.description,
    siteName: SITE_CONFIG.name,
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: `${SITE_CONFIG.name} - Smart Workplace Carpooling & Bikepooling`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE_CONFIG.name} - Smart Workplace Carpooling`,
    description: SITE_CONFIG.description,
    site: '@sharingwala',
    creator: '@sharingwala',
    images: ['/twitter-image'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: SITE_CONFIG.name,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`dark scroll-smooth ${fontSans.variable} ${fontDisplay.variable}`}>
      <body className="bg-brand-dark-bg text-slate-100 min-h-screen flex flex-col antialiased selection:bg-brand-gold-500 selection:text-slate-950">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-lg focus:bg-brand-gold-500 focus:px-4 focus:py-2 focus:font-bold focus:text-slate-950"
        >
          Skip to content
        </a>
        <JsonLd type="WebSite" />
        <JsonLd type="Organization" />
        <JsonLd type="SoftwareApplication" />
        <JsonLd type="Service" />
        <Navbar />
        <main id="main" className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

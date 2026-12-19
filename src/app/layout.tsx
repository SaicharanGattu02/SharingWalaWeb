import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/figtree';
import '@fontsource-variable/plus-jakarta-sans';
import { Season } from '@/components/layout/Season';
import {getFestival} from '@/lib/festivalServer';
import {activeFestival,palette} from '@/lib/festival';
import 'maplibre-gl/dist/maplibre-gl.css';
import './globals.css';
import { TravelShortcuts } from '@/components/layout/TravelShortcuts';
import { Navbar } from '@/components/layout/Navbar';
import { Splash } from '@/components/layout/Splash';
import { Footer } from '@/components/layout/Footer';
import { JsonLd } from '@/components/seo/JsonLd';
import { SITE_CONFIG } from '@/lib/constants';

import './journey.css';
import './theme.css';
import './services.css';
import { Providers } from '@/components/layout/Providers';
import { MobileTabBar } from '@/components/layout/MobileTabBar';

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#08181c' },
    { media: '(prefers-color-scheme: light)', color: '#f7f9f8' },
  ],
  colorScheme: 'dark light',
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

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const initial=await getFestival();
  const at=Date.now();
  const theme=activeFestival(initial,at);
  return (
    <html lang="en" suppressHydrationWarning className="scroll-smooth" data-festival={theme?.motif??"standard"} style={palette(theme) as React.CSSProperties}>
      <head>
        {/* Applies the saved (or system) theme before first paint, so there is no flash. */}
        <script dangerouslySetInnerHTML={{ __html: "(function(d){var t;try{t=localStorage.getItem('sw-theme')}catch(e){}if(t!=='light'&&t!=='dark')t=matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';d.classList.add(t);d.dataset.theme=t})(document.documentElement)" }} />
        {/*
          1) Enables scroll-reveal styles before first paint; if the app has not
             started within 4 s (blocked or failed scripts) it turns them off so
             no content stays hidden.
          2) Shows the brand splash on the first page load of a visit only, and
             removes it once the page has loaded (min 0.22 s, max 1.1 s).
             Without JavaScript the splash never appears.
        */}
        <script dangerouslySetInnerHTML={{ __html: "(function(d,w){d.classList.add('js');setTimeout(function(){if(!d.dataset.ready)d.classList.remove('js')},4000);var seen;try{seen=w.sessionStorage.getItem('sw-splash')}catch(e){seen='1'}if(seen)return;try{w.sessionStorage.setItem('sw-splash','1')}catch(e){}d.classList.add('splash');var t0=Date.now(),gone=false;function hide(){if(gone)return;gone=true;setTimeout(function(){d.classList.add('splash-out');setTimeout(function(){d.classList.remove('splash','splash-out')},450)},Math.max(0,220-(Date.now()-t0)))}if(document.readyState==='complete')hide();else w.addEventListener('load',hide);setTimeout(hide,1100);})(document.documentElement,window)" }} />
        {/* If JavaScript is blocked or fails, never leave scroll-reveal content hidden. */}
        <noscript>
          <style>{'[style*="opacity:0"]{opacity:1!important;transform:none!important}'}</style>
        </noscript>
      </head>
      <body className="bg-ink-950 text-slate-100 min-h-screen flex flex-col antialiased">
        <Splash />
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
        <Providers>
        <Navbar />
        <Season initial={initial} at={at}/>
        <main id="main" className="flex-grow">{children}</main>
        <TravelShortcuts />
        <Footer />
        <MobileTabBar />
        </Providers>
      </body>
    </html>
  );
}

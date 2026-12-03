import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { FaqClient } from './FaqClient';
import { JsonLd } from '@/components/seo/JsonLd';
import { SITE_CONFIG } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Frequently Asked Questions (FAQ) | Carpool & Bikepool Help',
  description:
    'Find answers to common questions about SharingWala: legal carpooling in India, driver KYC documentation, Shake SOS emergency features, fair cost-sharing, and privacy.',
  alternates: {
    canonical: '/faq',
  },
  keywords: [
    'carpool FAQ India',
    'is carpooling legal in India',
    'SharingWala verification rules',
    'driver KYC checklist carpool',
    'Shake SOS feature',
    'women only carpool',
    'bikepool Hyderabad cost',
    'SharingWala support',
  ],
  openGraph: {
    title: `FAQ | ${SITE_CONFIG.name} Commuter Help & Safety Guidelines`,
    description:
      'Answers to frequently asked questions about peer-to-peer carpooling, driver verification, pricing formulas, and commuter safety.',
    url: `https://${SITE_CONFIG.domain}/faq`,
    siteName: SITE_CONFIG.name,
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: `${SITE_CONFIG.name} FAQ`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Frequently Asked Questions | ${SITE_CONFIG.name}`,
    description:
      'Everything you need to know about SharingWala carpool and bikepool services.',
    images: ['/twitter-image'],
  },
};

const faqSchemaData = [
  {
    question: 'What is SharingWala?',
    answer:
      'SharingWala is a peer-to-peer workplace carpooling and bikepooling technology platform. It connects verified working professionals traveling along identical routes to share empty seats, split direct fuel and toll costs, and reduce single-occupancy vehicle traffic.',
  },
  {
    question: 'Is carpooling legal in India?',
    answer:
      'Yes. Non-commercial, peer-to-peer carpooling is entirely legal. SharingWala operates strictly as a cost-sharing community where hosts and riders share actual vehicle operating expenses without commercial taxi profits or surge tariffs.',
  },
  {
    question: 'How do I register an account?',
    answer:
      'You register using your 10-digit mobile number and receive a secure 6-digit OTP via SMS. After quick verification, you can complete your profile with your company email and preferred commute times.',
  },
  {
    question: 'Can I switch between passenger and driver roles?',
    answer:
      'Yes! You can toggle between Passenger mode (Find Rides) and Host mode (Offer Ride) anytime directly from the top bar or profile tab with a single tap.',
  },
  {
    question: 'What documents are required to become a verified host?',
    answer:
      'To host rides, you must upload: 1) A clear photo of your valid Government Driving License (DL), 2) Vehicle Registration Certificate (RC), and 3) A clean profile photo. Our administrative compliance team manually reviews these before awarding the Gold Verified Badge.',
  },
  {
    question: 'How long does KYC document review take?',
    answer:
      'Most KYC submissions are thoroughly reviewed and processed within 2 to 4 business hours during working days.',
  },
  {
    question: 'How is the seat price or fuel contribution determined?',
    answer:
      'The app calculates fair, direct fuel cost-sharing based on the total route kilometers, vehicle mileage category, and toll expenses. Hosts cannot charge arbitrary commercial taxi rates.',
  },
  {
    question: 'What does Route Match Percentage mean?',
    answer:
      'Route Match Percentage indicates how closely a host departure trajectory overlaps with your pickup and drop-off points. Higher percentages (e.g. 95%+) mean minimal detours and faster transit.',
  },
  {
    question: 'How does the hardware Shake SOS work?',
    answer:
      'Shake your phone firmly during a trip and the app opens an SOS screen with your current location. From there, one tap alerts your trusted contacts by SMS with a live location link, calls 112, or reaches the SharingWala safety team. You can also open SOS from the trip screen at any time.',
  },
  {
    question: 'What is the Women-Only commute filter?',
    answer:
      'Our Women-Only toggle lets female drivers and female commuters restrict search results and ride visibility exclusively to other verified women, ensuring complete comfort and safety.',
  },
  {
    question: 'Will other passengers see my mobile phone number?',
    answer:
      'No. You can chat and call directly inside the app to coordinate pickups without ever revealing your personal phone number.',
  },
];

const breadcrumbsData = [
  { name: 'Home', url: '/' },
  { name: 'Frequently Asked Questions', url: '/faq' },
];

export default function FAQPage() {
  return (
    <>
      <JsonLd type="Breadcrumbs" data={breadcrumbsData} />
      <JsonLd type="FAQPage" data={faqSchemaData} />
      <Suspense
        fallback={
          <div className="mx-auto max-w-3xl space-y-3 px-4 pb-20 pt-40" aria-busy="true" aria-label="Loading questions">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="skeleton h-16" />
            ))}
          </div>
        }
      >
        <FaqClient />
      </Suspense>
    </>
  );
}

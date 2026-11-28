import React from 'react';
import type { Metadata } from 'next';
import { HomeClient } from './HomeClient';
import { JsonLd } from '@/components/seo/JsonLd';
import { SITE_CONFIG } from '@/lib/constants';
import { getPublicStats } from '@/lib/api';

export const metadata: Metadata = {
  title: `${SITE_CONFIG.name} - Smart Carpool & Bikepool for Daily Commuters`,
  description:
    'SharingWala connects verified daily commuters for affordable, safe carpooling and bikepooling. Cut fuel expenses up to 70%, eliminate traffic stress, and travel safely with trusted professionals.',
  alternates: {
    canonical: '/',
  },
  keywords: [
    'carpool app India',
    'bikepool Hyderabad',
    'workplace carpooling',
    'daily office commute',
    'Hitech City carpool',
    'Gachibowli carpool',
    'Cyber Towers commute',
    'peer-to-peer carpool',
    'verified driver carpool',
    'women only carpool',
    'shake SOS safety carpool',
    'SharingWala',
    'Share2Go',
  ],
  openGraph: {
    title: `${SITE_CONFIG.name} - Smart Carpool & Bikepool for Daily Commuters`,
    description:
      'Cut monthly fuel expenses up to 70%, beat traffic gridlock, and commute safely with KYC-verified professionals in Hyderabad and top tech corridors.',
    url: `https://${SITE_CONFIG.domain}`,
    siteName: SITE_CONFIG.name,
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: `${SITE_CONFIG.name} - Smart Workplace Carpooling`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE_CONFIG.name} - Smart Workplace Carpooling & Bikepooling`,
    description:
      'Cut fuel expenses up to 70%, beat traffic gridlock, and commute safely with KYC-verified professionals.',
    images: ['/twitter-image'],
  },
};

const homeFaqsSchema = [
  {
    question: 'Is SharingWala legal and non-commercial?',
    answer:
      'Yes! SharingWala strictly operates under peer-to-peer personal vehicle cost-pooling principles. Vehicle hosts and passengers share actual fuel and toll costs without commercial surge pricing or profit-seeking taxi margins.',
  },
  {
    question: 'How does driver verification work?',
    answer:
      'Every ride host must submit their Government Driving License, Vehicle Registration Certificate (RC), and Profile details. Our administrative compliance team manually reviews and approves documentation before awarding the Gold Verified Badge.',
  },
  {
    question: 'What is the Shake SOS feature?',
    answer:
      'Built directly into our mobile application, the Shake SOS feature utilizes the smartphone accelerometer. In any critical situation, vigorously shaking the phone instantly broadcasts your live GPS location and sends emergency SMS/call notifications to your registered trusted contacts.',
  },
  {
    question: 'Do I have to share my phone number with other co-riders?',
    answer:
      'No. You can chat and call directly inside the app to coordinate pickups without ever revealing your personal phone number.',
  },
  {
    question: 'Can women choose to ride only with other women?',
    answer:
      'Yes. Our dedicated "Women-Only" filter enables female riders and drivers to exclusively search for and match with verified female commuters.',
  },
];

export default async function HomePage() {
  // Real aggregate numbers (cached 10 min); null hides the stats strip.
  const stats = await getPublicStats();
  return (
    <>
      <JsonLd type="FAQPage" data={homeFaqsSchema} />
      <HomeClient stats={stats} faqs={homeFaqsSchema} />
    </>
  );
}

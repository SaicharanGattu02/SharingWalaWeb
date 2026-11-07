import React from 'react';
import type { Metadata } from 'next';
import { ContactClient } from './ContactClient';
import { JsonLd } from '@/components/seo/JsonLd';
import { SITE_CONFIG } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Contact Us | Customer Support & 24/7 Safety Helpline',
  description:
    'Contact the SharingWala support team. Reach our verified support desk for driver KYC verification, ride inquiries, app feedback, and emergency safety support.',
  alternates: {
    canonical: '/contact',
  },
  keywords: [
    'contact SharingWala',
    'SharingWala customer support',
    'carpool support helpline',
    'SharingWala phone number',
    'Share2Go contact email',
    'driver KYC help',
  ],
  openGraph: {
    title: `Contact Us | ${SITE_CONFIG.name} Support & Helpline`,
    description:
      'Connect with SharingWala customer support and safety operations for quick assistance with rides, routes, and verification.',
    url: `https://${SITE_CONFIG.domain}/contact`,
    siteName: SITE_CONFIG.name,
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: `${SITE_CONFIG.name} Contact`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Contact Us | ${SITE_CONFIG.name} Support Desk`,
    description:
      'Connect with SharingWala customer support and safety operations.',
    images: ['/twitter-image'],
  },
};

const breadcrumbsData = [
  { name: 'Home', url: '/' },
  { name: 'Contact Us', url: '/contact' },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd type="Breadcrumbs" data={breadcrumbsData} />
      <ContactClient />
    </>
  );
}

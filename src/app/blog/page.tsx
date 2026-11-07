import React from 'react';
import type { Metadata } from 'next';
import { BlogListClient } from './BlogListClient';
import { JsonLd } from '@/components/seo/JsonLd';
import { SITE_CONFIG } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Carpooling Guides & Urban Commute Insights | SharingWala Blog',
  description:
    'Read expert guides on cutting fuel costs, navigating Hyderabad tech corridors, smartphone safety sensors, and peer-to-peer carpooling best practices.',
  alternates: {
    canonical: '/blog',
  },
  keywords: [
    'carpool blog',
    'bikepool guide',
    'Hyderabad commute hacks',
    'Hitech City traffic guide',
    'fuel cost calculation carpool',
    'safe commuting tips women',
    'peer-to-peer ride sharing',
  ],
  openGraph: {
    title: `Commuter Resources & Guides | ${SITE_CONFIG.name} Blog`,
    description:
      'Practical guides on cutting fuel costs, conquering tech corridor traffic, and carpooling safely with verified professionals.',
    url: `https://${SITE_CONFIG.domain}/blog`,
    siteName: SITE_CONFIG.name,
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: `${SITE_CONFIG.name} Blog`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Commuter Resources & Guides | ${SITE_CONFIG.name} Blog`,
    description:
      'Practical guides on cutting fuel costs, conquering tech corridor traffic, and carpooling safely.',
    images: ['/twitter-image'],
  },
};

const breadcrumbsData = [
  { name: 'Home', url: '/' },
  { name: 'Blog', url: '/blog' },
];

export default function BlogListingPage() {
  return (
    <>
      <JsonLd type="Breadcrumbs" data={breadcrumbsData} />
      <BlogListClient />
    </>
  );
}

import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { PageHeader } from '@/components/layout/PageHeader';
import { JsonLd } from '@/components/seo/JsonLd';
import { SITE_CONFIG } from '@/lib/constants';
import { TripPlannerClient } from './TripPlannerClient';

export const metadata: Metadata = {
  title: 'Trip Planner | Budget, Route Map & Day-by-Day Plans',
  description:
    'Plan a weekend getaway from your city: compare budgets per person, see the route on a map, live weather, how to get there and a day-by-day plan. Then find verified travel buddies on SharingWala.',
  alternates: { canonical: '/trip-planner' },
  openGraph: {
    title: `Trip Planner | ${SITE_CONFIG.name}`,
    description: 'Budgets, route maps, weather and day-by-day plans for trips from your city.',
    url: `https://${SITE_CONFIG.domain}/trip-planner`,
    siteName: SITE_CONFIG.name,
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'SharingWala Trip Planner' }],
  },
};

const breadcrumbsData = [
  { name: 'Home', url: '/' },
  { name: 'Trip Planner', url: '/trip-planner' },
];

export default function TripPlannerPage() {
  return (
    <div>
      <JsonLd type="Breadcrumbs" data={breadcrumbsData} />
      <PageHeader
        badge="Trip planner"
        title="Plan your next trip in a minute"
        description="Pick where you're starting from, how many days and who's coming. See what it costs, the route on a map, the weather and a day-by-day plan — the same planner as in the SharingWala app."
        breadcrumbs={[{ label: 'Trip planner' }]}
      />
      <Suspense
        fallback={
          <div className="container-x pb-24 pt-10">
            <div className="skeleton h-[220px] !rounded-3xl" />
          </div>
        }
      >
        <TripPlannerClient />
      </Suspense>
    </div>
  );
}

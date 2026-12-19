import type { Metadata } from 'next';
import { Suspense } from 'react';
import { TripsView } from './TripsView';

export const metadata: Metadata = { title: 'My trips', robots: { index: false, follow: false } };

export default function Page() {
  return (
    <Suspense>
      <TripsView />
    </Suspense>
  );
}

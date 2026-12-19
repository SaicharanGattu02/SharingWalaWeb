import type { Metadata } from 'next';
import { Suspense } from 'react';
import { HostDashboard } from './HostDashboard';

export const metadata: Metadata = { title: 'Hosting', robots: { index: false, follow: false } };

export default function Page() {
  return (
    <Suspense>
      <HostDashboard />
    </Suspense>
  );
}

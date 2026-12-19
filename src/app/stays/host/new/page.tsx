import type { Metadata } from 'next';
import { Suspense } from 'react';
import { StayFormView } from '@/components/stays/StayForm';

export const metadata: Metadata = { title: 'List your home', robots: { index: false, follow: false } };

export default function Page() {
  return (
    <Suspense>
      <StayFormView />
    </Suspense>
  );
}

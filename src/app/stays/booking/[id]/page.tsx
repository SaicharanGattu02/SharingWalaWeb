import type { Metadata } from 'next';
import { Suspense } from 'react';
import { BookingView } from './BookingView';

export const metadata: Metadata = { title: 'Booking details', robots: { index: false, follow: false } };

export default function Page() {
  return (
    <Suspense>
      <BookingView />
    </Suspense>
  );
}

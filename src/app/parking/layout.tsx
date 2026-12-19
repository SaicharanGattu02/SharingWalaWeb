import { ServiceNav } from '@/components/layout/ServiceNav';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: { default: 'Find parking near you', template: '%s | SharingWala Parking' },
  description:
    'Book a verified private parking space by the hour, week or month, or earn from your empty spot. Bikes and cars, pay the owner directly.',
  alternates: { canonical: '/parking' },
};

export default function ParkingLayout({ children }: { children: React.ReactNode }) {
  return <div className="service-page min-h-[70vh] pb-24 pt-20 lg:pt-24" data-service="parking">
    <ServiceNav service="parking" />
    {children}
  </div>;
}

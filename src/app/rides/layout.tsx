import { ServiceNav } from '@/components/layout/ServiceNav';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: { default: 'Find a carpool or bike ride', template: '%s | SharingWala Rides' },
  description:
    'Find carpool and bikepool rides with verified commuters going your way. Request a seat, the driver confirms, and you share only the fuel cost.',
  alternates: { canonical: '/rides' },
};

export default function RidesLayout({ children }: { children: React.ReactNode }) {
  return <div className="service-page min-h-[70vh] pb-24 pt-20 lg:pt-24" data-service="rides">
    <ServiceNav service="rides" />
    {children}
  </div>;
}

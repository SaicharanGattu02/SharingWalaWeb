import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: { default: 'Find a carpool or bike ride', template: '%s | SharingWala Rides' },
  description:
    'Find carpool and bikepool rides with verified commuters going your way. Request a seat, the driver confirms, and you share only the fuel cost.',
  alternates: { canonical: '/rides' },
};

export default function RidesLayout({ children }: { children: React.ReactNode }) {
  return <div className="min-h-[70vh] pb-24 pt-24 lg:pt-28">{children}</div>;
}

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: { default: 'HomelyStay: Book verified homestays', template: '%s | HomelyStay by SharingWala' },
  description:
    'Find homely stays hosted by verified locals. Request your dates, the host confirms, and you pay the host directly at check-in. No booking fees.',
  alternates: { canonical: '/stays' },
};

export default function StaysLayout({ children }: { children: React.ReactNode }) {
  return <div className="min-h-[70vh] pb-24 pt-24 lg:pt-28">{children}</div>;
}

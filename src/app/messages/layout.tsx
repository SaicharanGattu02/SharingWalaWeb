import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: { default: 'Messages', template: '%s | SharingWala' },
  robots: { index: false, follow: false },
};

export default function MessagesLayout({ children }: { children: React.ReactNode }) {
  return <div className="min-h-[70vh] pb-16 pt-24 lg:pt-28">{children}</div>;
}

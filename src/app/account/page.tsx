import type { Metadata } from 'next';
import { AccountView } from './AccountView';

export const metadata: Metadata = { title: 'Your account', robots: { index: false, follow: false } };

export default function Page() {
  return (
    <div className="min-h-[70vh] pb-16 pt-24 lg:pt-28">
      <AccountView />
    </div>
  );
}

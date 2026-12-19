import type { Metadata } from 'next';
import { MyRidesView } from './MyRidesView';

export const metadata: Metadata = { title: 'My rides', robots: { index: false, follow: false } };

export default function Page() {
  return <MyRidesView />;
}

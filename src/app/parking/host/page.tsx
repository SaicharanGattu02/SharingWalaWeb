import type { Metadata } from 'next';
import { ParkingHostView } from './ParkingHostView';

export const metadata: Metadata = { title: 'Your parking spaces', robots: { index: false, follow: false } };

export default function Page() {
  return <ParkingHostView />;
}

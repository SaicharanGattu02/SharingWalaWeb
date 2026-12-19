import type { Metadata } from 'next';
import { ParkingBookingsView } from './ParkingBookingsView';

export const metadata: Metadata = { title: 'My parking', robots: { index: false, follow: false } };

export default function Page() {
  return <ParkingBookingsView />;
}

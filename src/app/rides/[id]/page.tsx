import type { Metadata } from 'next';
import { RideDetailsView } from './RideDetailsView';

// Rides expire within a day, so individual ride pages are kept out of search results.
export const metadata: Metadata = { title: 'Ride details', robots: { index: false, follow: true } };

export default async function RidePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <RideDetailsView id={decodeURIComponent(id)} />;
}

import type { Metadata } from 'next';
import { SlotDetailsView } from './SlotDetailsView';

const API = (process.env.NEXT_PUBLIC_API_URL || 'https://api.sharingwala.com/api/v1').replace(/\/$/, '');

type SlotMeta = { title?: string; address?: string; pricePerHour?: number; images?: string[] };

async function getSlot(id: string): Promise<SlotMeta | null> {
  try {
    const res = await fetch(`${API}/parking/slots/${encodeURIComponent(id)}`, { next: { revalidate: 600 } });
    if (!res.ok) return null;
    return ((await res.json())?.data as SlotMeta) ?? null;
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const slot = await getSlot(decodeURIComponent(id));
  if (!slot) return { title: 'Parking space' };
  const title = `${slot.title || 'Parking space'}${slot.address ? `, ${slot.address.split(',').slice(-2).join(',').trim()}` : ''}`;
  const description = `Book this verified private parking space${slot.pricePerHour ? ` from ₹${Math.round(slot.pricePerHour)}/hour` : ''}. Hourly, weekly and monthly plans. Pay the owner directly.`;
  return {
    title,
    description,
    alternates: { canonical: `/parking/${id}` },
    openGraph: { title, description, images: slot.images?.[0] ? [slot.images[0]] : undefined },
  };
}

export default async function SlotPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <SlotDetailsView id={decodeURIComponent(id)} />;
}

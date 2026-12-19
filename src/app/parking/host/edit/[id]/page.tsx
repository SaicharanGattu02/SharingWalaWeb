import type { Metadata } from 'next';
import { SlotFormView } from '@/components/parking/SlotForm';

export const metadata: Metadata = { title: 'Edit parking space', robots: { index: false, follow: false } };

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <SlotFormView editId={decodeURIComponent(id)} />;
}

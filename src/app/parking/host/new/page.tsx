import type { Metadata } from 'next';
import { SlotFormView } from '@/components/parking/SlotForm';

export const metadata: Metadata = { title: 'List your parking space', robots: { index: false, follow: false } };

export default function Page() {
  return <SlotFormView />;
}

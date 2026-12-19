import { Suspense } from 'react';
import { RidesSearch } from './RidesSearch';

export default function RidesPage() {
  return (
    <Suspense>
      <RidesSearch />
    </Suspense>
  );
}

import { Suspense } from 'react';
import { StaysSearch } from './StaysSearch';

export default function StaysPage() {
  return (
    <Suspense>
      <StaysSearch />
    </Suspense>
  );
}

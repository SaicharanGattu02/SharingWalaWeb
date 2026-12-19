import { Suspense } from 'react';
import { StayDetailsView } from './StayDetailsView';

export default function StayPage() {
  return (
    <Suspense>
      <StayDetailsView />
    </Suspense>
  );
}

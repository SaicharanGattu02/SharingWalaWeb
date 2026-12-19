import { Suspense } from 'react';
import { ParkingSearch } from './ParkingSearch';

export default function ParkingPage() {
  return (
    <Suspense>
      <ParkingSearch />
    </Suspense>
  );
}

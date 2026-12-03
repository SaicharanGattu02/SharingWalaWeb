import { BrandLoader } from '@/components/layout/Splash';

/** Shown while a page's server data is on its way — same mark as the first-load splash. */
export default function Loading() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center pt-16">
      <BrandLoader label="Loading page" />
    </div>
  );
}

import React from 'react';
import { cn } from '@/lib/utils';

/**
 * The SharingWala signature: two glowing stops joined by a flowing dotted
 * route — the same idea as the route card in the app.
 */
export function RouteLine({ className, vertical = false }: { className?: string; vertical?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      className={cn('overflow-visible', className)}
      viewBox={vertical ? '0 0 24 200' : '0 0 200 24'}
      preserveAspectRatio="none"
      fill="none"
    >
      {vertical ? (
        <>
          <path d="M12 12 V188" stroke="rgba(255,193,7,0.55)" strokeWidth="2" strokeLinecap="round" strokeDasharray="2 10" className="animate-route-dash" />
          <circle cx="12" cy="12" r="6" fill="#0B0F17" stroke="#FFC107" strokeWidth="3" />
          <circle cx="12" cy="188" r="6" fill="#FFC107" />
        </>
      ) : (
        <>
          <path d="M12 12 C70 -6, 130 30, 188 12" stroke="rgba(255,193,7,0.55)" strokeWidth="2" strokeLinecap="round" strokeDasharray="2 10" className="animate-route-dash" />
          <circle cx="12" cy="12" r="6" fill="#0B0F17" stroke="#FFC107" strokeWidth="3" />
          <circle cx="188" cy="12" r="6" fill="#FFC107" />
        </>
      )}
    </svg>
  );
}

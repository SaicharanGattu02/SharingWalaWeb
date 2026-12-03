'use client';

import React, { useRef } from 'react';
import { cn } from '@/lib/utils';

/**
 * Card with a faint light that follows the mouse (see .spotlight in
 * globals.css). Touch devices get a plain card.
 */
export function SpotlightCard({
  children,
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  const ref = useRef<HTMLDivElement>(null);
  const frame = useRef<number>(0);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const el = ref.current;
    if (!el) return;
    const { clientX, clientY } = e;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const rect = el.getBoundingClientRect();
      el.style.setProperty('--spot-x', `${clientX - rect.left}px`);
      el.style.setProperty('--spot-y', `${clientY - rect.top}px`);
    });
  };

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      className={cn(
        'spotlight rounded-2xl border border-white/[0.08] bg-ink-850 shadow-card transition-[transform,box-shadow,border-color] duration-300 ease-brand hover:-translate-y-0.5 hover:border-white/[0.14] hover:shadow-card-hover',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

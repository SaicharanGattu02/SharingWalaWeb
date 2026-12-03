import React from 'react';
import { Reveal } from '@/components/motion/Reveal';
import { cn } from '@/lib/utils';

/** Eyebrow + display title + supporting line, shared by every home section. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  id,
}: {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  align?: 'center' | 'left';
  id?: string;
}) {
  const center = align === 'center';
  return (
    <div className={cn('mb-12 sm:mb-16', center ? 'mx-auto max-w-3xl text-center' : 'max-w-2xl')}>
      <Reveal y={8}>
        <p className={cn('eyebrow mb-4', center && 'justify-center')}>{eyebrow}</p>
      </Reveal>
      <Reveal delay={0.05}>
        <h2 id={id} className="text-balance font-display text-3xl font-bold leading-[1.1] text-white sm:text-4xl lg:text-5xl">
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={0.1}>
          <p className="mx-auto mt-5 max-w-2xl text-pretty text-base leading-relaxed text-slate-400 sm:text-lg">{description}</p>
        </Reveal>
      )}
    </div>
  );
}

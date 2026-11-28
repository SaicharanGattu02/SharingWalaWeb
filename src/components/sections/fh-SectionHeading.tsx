import React from 'react';
import { Reveal } from '@/components/motion/Reveal';
import { cn } from '@/lib/utils';

interface SectionHeadingProps {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: 'left' | 'center';
  className?: string;
  /** Heading id, so the section can be labelled with aria-labelledby. */
  id?: string;
}

/** Eyebrow + display heading + intro, revealed on scroll. Shared by Features / How it works / About. */
export function SectionHeading({ eyebrow, title, description, align = 'left', className, id }: SectionHeadingProps) {
  const center = align === 'center';
  return (
    <div className={cn('max-w-3xl', center && 'mx-auto text-center', className)}>
      {eyebrow && (
        <Reveal y={12}>
          <p className={cn('eyebrow mb-4', center && 'justify-center')}>{eyebrow}</p>
        </Reveal>
      )}
      <Reveal delay={0.06}>
        <h2
          id={id}
          className="text-balance font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-4xl md:text-[2.75rem]"
        >
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={0.12}>
          <p className="mt-4 text-pretty text-base leading-relaxed text-slate-400 sm:text-lg">{description}</p>
        </Reveal>
      )}
    </div>
  );
}

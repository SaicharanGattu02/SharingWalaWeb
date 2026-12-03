import React from 'react';
import { cn } from '@/lib/utils';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  /** `emerald-border` is kept for older markup and renders like `default`. */
  variant?: 'default' | 'glass' | 'gold-border' | 'emerald-border';
  hoverEffect?: boolean;
}

export function Card({ children, variant = 'default', hoverEffect = true, className, ...props }: CardProps) {
  const variants = {
    default: 'border-white/[0.08] bg-ink-850 text-slate-100',
    glass: 'glass-panel text-slate-100',
    'gold-border': 'border-brand-gold-500/25 bg-gradient-to-b from-brand-gold-500/[0.06] to-ink-850 text-slate-100',
    'emerald-border': 'border-white/[0.08] bg-ink-850 text-slate-100',
  };

  return (
    <div
      className={cn(
        'rounded-2xl border p-6 shadow-card transition-[transform,box-shadow,border-color] duration-300 ease-brand',
        variants[variant],
        hoverEffect && 'hover:-translate-y-0.5 hover:border-white/[0.14] hover:shadow-card-hover',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

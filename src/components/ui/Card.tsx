import React from 'react';
import { cn } from '@/lib/utils';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  variant?: 'default' | 'glass' | 'gold-border' | 'emerald-border';
  hoverEffect?: boolean;
}

export function Card({ children, variant = 'default', hoverEffect = true, className, ...props }: CardProps) {
  const variants = {
    default: 'border-white/[0.07] bg-brand-dark-card/70 text-slate-100',
    glass: 'glass-panel text-slate-100',
    'gold-border': 'border-brand-gold-500/30 bg-gradient-to-b from-brand-gold-500/[0.06] to-brand-dark-card/80 text-slate-100',
    'emerald-border': 'border-brand-carpool/30 bg-gradient-to-b from-brand-carpool/[0.06] to-brand-dark-card/80 text-slate-100',
  };

  return (
    <div
      className={cn(
        'rounded-2xl border p-6 shadow-card transition-[transform,box-shadow,border-color] duration-500 ease-brand',
        variants[variant],
        hoverEffect && 'hover:-translate-y-1 hover:border-brand-gold-500/30 hover:shadow-card-hover',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

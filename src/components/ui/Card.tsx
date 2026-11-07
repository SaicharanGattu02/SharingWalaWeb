import React from 'react';
import { cn } from '@/lib/utils';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  variant?: 'default' | 'glass' | 'gold-border' | 'emerald-border';
  hoverEffect?: boolean;
}

export function Card({
  children,
  variant = 'default',
  hoverEffect = true,
  className,
  ...props
}: CardProps) {
  const variants = {
    default: 'bg-brand-dark-card border-brand-dark-border text-slate-100',
    glass: 'glass-panel text-slate-100',
    'gold-border': 'bg-brand-dark-card border-brand-gold-500/30 text-slate-100',
    'emerald-border': 'bg-brand-dark-card border-brand-carpool/30 text-slate-100',
  };

  return (
    <div
      className={cn(
        'rounded-2xl border p-6 transition-all duration-300',
        variants[variant],
        hoverEffect &&
          'hover:border-brand-gold-500/50 hover:shadow-xl hover:shadow-black/40 hover:-translate-y-1',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}


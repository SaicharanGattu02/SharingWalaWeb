import React from 'react';
import { cn } from '@/lib/utils';
import { ShieldCheck, CheckCircle2, Sparkles, Compass } from 'lucide-react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'gold' | 'emerald' | 'sapphire' | 'slate' | 'verified';
  className?: string;
}

export function Badge({ children, variant = 'gold', className }: BadgeProps) {
  const variants = {
    gold: 'bg-brand-gold-500/15 text-brand-gold-400 border-brand-gold-500/30',
    emerald: 'bg-brand-carpool/15 text-brand-carpool-emerald border-brand-carpool/30',
    sapphire: 'bg-brand-bikepool/15 text-brand-bikepool-sapphire border-brand-bikepool/30',
    slate: 'bg-slate-800/80 text-slate-300 border-slate-700/60',
    verified: 'bg-brand-gold-500/15 text-brand-gold-400 border-brand-gold-500/40 font-bold',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border backdrop-blur-sm',
        variants[variant],
        className
      )}
    >
      {variant === 'verified' && <CheckCircle2 className="w-3.5 h-3.5 text-brand-gold-500" />}
      {children}
    </span>
  );
}


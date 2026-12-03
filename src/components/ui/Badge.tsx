import React from 'react';
import { cn } from '@/lib/utils';
import { CheckCircle2 } from 'lucide-react';

interface BadgeProps {
  children: React.ReactNode;
  /** emerald / sapphire are kept for older markup; they use the neutral style. */
  variant?: 'gold' | 'emerald' | 'sapphire' | 'slate' | 'verified';
  className?: string;
}

export function Badge({ children, variant = 'gold', className }: BadgeProps) {
  const neutral = 'bg-white/[0.05] text-slate-300 border-white/10';
  const variants = {
    gold: 'bg-brand-gold-500/10 text-brand-gold-300 border-brand-gold-500/25',
    emerald: neutral,
    sapphire: neutral,
    slate: neutral,
    verified: 'bg-brand-gold-500/10 text-brand-gold-300 border-brand-gold-500/30',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold',
        variants[variant],
        className
      )}
    >
      {variant === 'verified' && <CheckCircle2 className="h-3.5 w-3.5 text-brand-gold-400" aria-hidden="true" />}
      {children}
    </span>
  );
}

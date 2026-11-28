'use client';

import React from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Loader2 } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'emerald';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  /** Opens in a new tab (external links such as the app stores). */
  external?: boolean;
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const base =
  'group/btn relative isolate inline-flex select-none items-center justify-center overflow-hidden whitespace-nowrap rounded-xl font-bold tracking-wide transition-[transform,background-color,box-shadow,border-color,color] duration-300 ease-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0F17] active:scale-[0.97] disabled:pointer-events-none disabled:opacity-60';

const variants = {
  primary:
    'bg-brand-gold-500 text-slate-950 shadow-[0_10px_30px_-10px_rgba(255,193,7,0.6)] hover:bg-brand-gold-400 hover:shadow-[0_14px_40px_-10px_rgba(255,193,7,0.75)] hover:-translate-y-0.5',
  secondary:
    'border border-white/10 bg-white/[0.04] text-white backdrop-blur hover:border-white/20 hover:bg-white/[0.08] hover:-translate-y-0.5',
  outline:
    'border-2 border-brand-gold-500/80 text-brand-gold-400 hover:bg-brand-gold-500/10 hover:text-brand-gold-300 hover:-translate-y-0.5',
  ghost: 'text-slate-300 hover:bg-white/[0.06] hover:text-white',
  emerald:
    'bg-brand-carpool text-white shadow-[0_10px_30px_-12px_rgba(16,185,129,0.6)] hover:bg-brand-carpool-emerald hover:-translate-y-0.5',
};

const sizes = {
  sm: 'min-h-[40px] gap-1.5 px-4 text-xs sm:text-sm',
  md: 'min-h-[44px] gap-2 px-5 text-sm',
  lg: 'min-h-[52px] gap-2.5 px-7 text-base',
};

/** Light sweep across filled buttons on hover. */
function Shine({ show }: { show: boolean }) {
  if (!show) return null;
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 -left-1/2 -z-10 w-1/2 -skew-x-12 bg-white/30 opacity-0 blur-md transition-all duration-700 ease-brand group-hover/btn:left-[120%] group-hover/btn:opacity-100"
    />
  );
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  external,
  isLoading = false,
  leftIcon,
  rightIcon,
  className,
  disabled,
  ...props
}: ButtonProps) {
  const classes = cn(base, variants[variant], sizes[size], className);
  const shine = variant === 'primary' || variant === 'emerald';
  const right = rightIcon ? (
    <span className="transition-transform duration-300 ease-brand group-hover/btn:translate-x-0.5">{rightIcon}</span>
  ) : null;

  if (href) {
    const content = (
      <>
        <Shine show={shine} />
        {leftIcon}
        <span>{children}</span>
        {right}
      </>
    );
    if (external) {
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button className={classes} disabled={disabled || isLoading} aria-busy={isLoading || undefined} {...props}>
      <Shine show={shine} />
      {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : leftIcon}
      <span>{children}</span>
      {!isLoading && right}
    </button>
  );
}

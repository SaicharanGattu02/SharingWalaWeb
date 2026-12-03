'use client';

import React from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Loader2 } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** `emerald` is kept for older markup and renders like `primary`. */
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'emerald' | 'light';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  /** Opens in a new tab (external links such as the app stores). */
  external?: boolean;
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const base =
  'group/btn relative inline-flex select-none items-center justify-center whitespace-nowrap rounded-full font-semibold ' +
  'transition-[transform,background-color,box-shadow,border-color,color] duration-200 ease-brand ' +
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold-400 focus-visible:ring-offset-2 focus-visible:ring-offset-ink-950 ' +
  'active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50';

const primary =
  'bg-brand-gold-500 text-ink-950 shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_1px_2px_rgba(0,0,0,0.4)] hover:bg-brand-gold-400';

const variants = {
  primary,
  emerald: primary,
  light: 'bg-white text-ink-950 hover:bg-slate-200',
  secondary: 'border border-white/[0.12] bg-white/[0.04] text-white hover:border-white/25 hover:bg-white/[0.08]',
  outline: 'border border-brand-gold-500/50 text-brand-gold-300 hover:border-brand-gold-400 hover:bg-brand-gold-500/10',
  ghost: 'text-slate-300 hover:bg-white/[0.06] hover:text-white',
};

const sizes = {
  sm: 'min-h-[40px] gap-1.5 px-4 text-sm',
  md: 'min-h-[44px] gap-2 px-5 text-sm',
  lg: 'min-h-[52px] gap-2 px-7 text-[15px]',
};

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
  const right = rightIcon ? (
    <span className="transition-transform duration-200 ease-brand group-hover/btn:translate-x-0.5">{rightIcon}</span>
  ) : null;

  if (href) {
    const content = (
      <>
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
      {isLoading ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : leftIcon}
      <span>{children}</span>
      {!isLoading && right}
    </button>
  );
}

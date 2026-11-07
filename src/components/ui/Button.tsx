'use client';

import React from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Loader2 } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'emerald';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  isLoading = false,
  leftIcon,
  rightIcon,
  className,
  disabled,
  ...props
}: ButtonProps) {
  const baseStyles =
    'inline-flex items-center justify-center font-bold tracking-wide rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed';

  const variants = {
    primary:
      'bg-brand-gold-500 hover:bg-brand-gold-400 text-slate-950 font-extrabold shadow-lg shadow-brand-gold-500/20 focus:ring-brand-gold-500 active:scale-[0.98]',
    secondary:
      'bg-brand-dark-card hover:bg-brand-dark-cardHover text-white border border-brand-dark-border focus:ring-slate-700 active:scale-[0.98]',
    outline:
      'border-2 border-brand-gold-500 text-brand-gold-500 hover:bg-brand-gold-500/10 focus:ring-brand-gold-500 active:scale-[0.98]',
    ghost:
      'text-slate-300 hover:text-white hover:bg-white/5 focus:ring-slate-500',
    emerald:
      'bg-brand-carpool hover:bg-brand-carpool-emerald text-white font-extrabold shadow-lg shadow-brand-carpool/20 focus:ring-brand-carpool active:scale-[0.98]',
  };

  const sizes = {
    sm: 'text-xs px-3.5 py-1.5 gap-1.5',
    md: 'text-sm px-5 py-2.5 gap-2',
    lg: 'text-base px-7 py-3.5 gap-2.5',
  };

  const classes = cn(baseStyles, variants[variant], sizes[size], className);

  if (href) {
    return (
      <Link href={href} className={classes}>
        {leftIcon}
        <span>{children}</span>
        {rightIcon}
      </Link>
    );
  }

  return (
    <button className={classes} disabled={disabled || isLoading} {...props}>
      {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : leftIcon}
      <span>{children}</span>
      {!isLoading && rightIcon}
    </button>
  );
}


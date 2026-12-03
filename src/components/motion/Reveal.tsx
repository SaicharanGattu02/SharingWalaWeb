'use client';

import React, { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

/*
 * Scroll reveals in plain CSS + one shared IntersectionObserver.
 *
 * Content is only hidden when <html> has the `js` class, which an inline
 * script in the root layout adds before first paint and removes again if the
 * app fails to start. So without JavaScript (or if it breaks) everything is
 * simply visible. Styles live in globals.css (.reveal / .stagger).
 */

let observer: IntersectionObserver | null = null;

function observe(el: Element) {
  if (typeof IntersectionObserver === 'undefined') {
    el.classList.add('is-visible');
    return () => {};
  }
  observer ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer?.unobserve(entry.target);
        }
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.01 }
  );
  observer.observe(el);
  return () => observer?.unobserve(el);
}

/** Marks the app as started so the layout's safety timer keeps reveals enabled. */
function markReady() {
  document.documentElement.dataset.ready = '1';
}

function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    markReady();
    const el = ref.current;
    if (!el) return;
    return observe(el);
  }, []);
  return ref;
}

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  /** Seconds before this element animates in. */
  delay?: number;
  /** Starting vertical offset in px. */
  y?: number;
  as?: 'div' | 'section' | 'li' | 'span' | 'article';
}

/** Fades and rises into view once, when scrolled to. */
export function Reveal({ children, className, delay = 0, y = 20, as = 'div' }: RevealProps) {
  const ref = useReveal<HTMLElement>();
  const Comp = as as React.ElementType;
  const style = { '--reveal-delay': `${delay}s`, '--reveal-y': `${y}px` } as React.CSSProperties;
  return (
    <Comp ref={ref} className={cn('reveal', className)} style={style}>
      {children}
    </Comp>
  );
}

/** Children wrapped in <StaggerItem> appear one after another. */
export function StaggerGroup({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className={cn('stagger', className)}>
      {children}
    </div>
  );
}

export function StaggerItem({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn('stagger-item', className)}>{children}</div>;
}

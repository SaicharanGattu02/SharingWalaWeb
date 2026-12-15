'use client';

import { useMotionPreference } from '@/components/motion/useMotionPreference';

import React, { useEffect, useRef, useState } from 'react';
import { useInView, animate } from 'framer-motion';
import { formatCount } from '@/lib/api';

/** Counts up to [value] the first time it scrolls into view. */
export function CountUp({ value, suffix = '', className }: { value: number; suffix?: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' });
  const reduce = useMotionPreference();
  const [display, setDisplay] = useState(reduce ? value : 0);

  useEffect(() => {
    if (!inView || reduce) {
      if (reduce) setDisplay(value);
      return;
    }
    const controls = animate(0, value, {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, reduce, value]);

  return (
    <span ref={ref} className={className}>
      {formatCount(display)}
      {suffix}
    </span>
  );
}

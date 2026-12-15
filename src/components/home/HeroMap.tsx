'use client';

import { useMotionPreference } from '@/components/motion/useMotionPreference';

import React, { useEffect, useId, useRef } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { BadgeCheck, Navigation, UsersRound } from 'lucide-react';

// One route, used for the drawn line and for the moving vehicle.
const ROUTE = 'M92 440 C 150 420, 168 360, 214 330 S 300 300, 318 248 S 360 160, 420 140 S 482 112, 500 84';

// Faint street grid (static).
const STREETS = [
  'M0 120 H560', 'M0 210 H560', 'M0 300 H560', 'M0 390 H560', 'M0 470 H560',
  'M70 0 V520', 'M170 0 V520', 'M270 0 V520', 'M370 0 V520', 'M470 0 V520',
];
// A few main roads, slightly brighter.
const ARTERIALS = ['M0 360 C 140 330, 260 380, 560 280', 'M120 0 C 160 160, 300 260, 300 520', 'M560 60 C 420 120, 380 260, 520 520'];

/**
 * Illustrative live-ride map for the hero: a route draws in, a car follows
 * it, and pickup / drop points pulse a few times. Purely decorative: no real
 * locations or users. The animation pauses when off-screen and is replaced by
 * a still frame for people who prefer reduced motion.
 */
export function HeroMap() {
  const reduce = useMotionPreference();
  const wrapRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const rawId = useId();
  const id = rawId.replace(/[^a-zA-Z0-9]/g, '');
  const routeId = `route-${id}`;

  // Pause the SVG animation clock while the map is not visible.
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || reduce) return;
    const io = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? svg.unpauseAnimations() : svg.pauseAnimations()),
      { threshold: 0.05 }
    );
    io.observe(svg);
    return () => io.disconnect();
  }, [reduce]);

  // Gentle parallax for the floating cards.
  const { scrollYProgress } = useScroll({ target: wrapRef, offset: ['start start', 'end start'] });
  const cardUp = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -40]);
  const cardDown = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 30]);

  // Subtle 3D tilt toward the mouse (desktop only).
  const rx = useSpring(useMotionValue(0), { stiffness: 120, damping: 20 });
  const ry = useSpring(useMotionValue(0), { stiffness: 120, damping: 20 });
  const onMove = (e: React.PointerEvent) => {
    if (reduce || e.pointerType !== 'mouse' || !wrapRef.current) return;
    const r = wrapRef.current.getBoundingClientRect();
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 6);
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * 6);
  };
  const onLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <div
      ref={wrapRef}
      className="relative mx-auto w-full max-w-[560px] [perspective:1400px]"
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      aria-hidden="true"
    >
      <div className="anim-rise" style={{ animationDelay: '0.2s' }}>
      <motion.div
        style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }}
        className="relative overflow-hidden rounded-[28px] border border-white/[0.08] bg-ink-850 shadow-lift"
      >
        <svg ref={svgRef} viewBox="0 0 560 520" className="block h-auto w-full" fill="none">
          <defs>
            <radialGradient id={`glow-${id}`} cx="50%" cy="40%" r="70%">
              <stop offset="0%" stopColor="#151A22" />
              <stop offset="100%" stopColor="#0B0E13" />
            </radialGradient>
            <linearGradient id={`route-grad-${id}`} x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#FCD15A" />
              <stop offset="100%" stopColor="#F5B00B" />
            </linearGradient>
          </defs>

          <rect width="560" height="520" fill={`url(#glow-${id})`} />

          {/* Lake */}
          <path
            d="M360 330 C 400 300, 470 310, 486 352 C 500 392, 460 430, 414 424 C 370 418, 330 370, 360 330 Z"
            fill="#0E1A24"
            stroke="rgba(148,163,184,0.10)"
          />
          {/* Park */}
          <rect x="190" y="130" width="70" height="56" rx="10" fill="rgba(148,163,184,0.04)" />

          {/* Streets */}
          <g stroke="rgba(255,255,255,0.045)" strokeWidth="1">
            {STREETS.map((d) => (
              <path key={d} d={d} />
            ))}
          </g>
          <g stroke="rgba(255,255,255,0.08)" strokeWidth="6" strokeLinecap="round">
            {ARTERIALS.map((d) => (
              <path key={d} d={d} />
            ))}
          </g>

          {/* Route: soft underlay + drawn line */}
          <path d={ROUTE} stroke="rgba(245,176,11,0.12)" strokeWidth="14" strokeLinecap="round" />
          <path
            id={routeId}
            d={ROUTE}
            pathLength={1}
            stroke={`url(#route-grad-${id})`}
            strokeWidth="4"
            strokeLinecap="round"
            className="anim-draw"
          />

          {/* Pickup */}
          <g transform="translate(92 440)">
            <circle r="16" fill="rgba(245,176,11,0.18)" className="origin-center animate-soft-ping [animation-iteration-count:3] [transform-box:fill-box]" />
            <circle r="9" fill="#07090D" stroke="#F5B00B" strokeWidth="4" />
          </g>

          {/* Co-rider pickup on the way */}
          <circle cx="318" cy="248" r="7" fill="#F1F5F9" stroke="#07090D" strokeWidth="3" className="anim-pop" style={{ animationDelay: '1.5s' }} />

          {/* Drop */}
          <g className="anim-fade" style={{ animationDelay: '2.1s' }}>
            <g transform="translate(500 84)">
              <circle r="16" fill="rgba(245,176,11,0.18)" className="origin-center animate-soft-ping [animation-delay:2.2s] [animation-iteration-count:3] [transform-box:fill-box]" />
              <path d="M0 -22 C 9 -22 14 -15 14 -8 C 14 2 0 12 0 12 C 0 12 -14 2 -14 -8 C -14 -15 -9 -22 0 -22 Z" fill="#F5B00B" transform="translate(0 -6)" />
              <circle cy="-14" r="4.5" fill="#07090D" />
            </g>
          </g>

          {/* Vehicle following the route */}
          <g>
            {reduce ? (
              <g transform="translate(318 248) rotate(-55)">
                <Car />
              </g>
            ) : (
              <g opacity="0">
                <set attributeName="opacity" to="1" begin="2.2s" fill="freeze" />
                <animateMotion dur="9s" begin="2.2s" repeatCount="indefinite" rotate="auto" keyPoints="0;1" keyTimes="0;1" calcMode="spline" keySplines="0.45 0 0.55 1">
                  <mpath href={`#${routeId}`} />
                </animateMotion>
                <Car />
              </g>
            )}
          </g>
        </svg>

        {/* Bottom ride card inside the map */}
        <div className="absolute inset-x-4 bottom-4 flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-ink-950/85 p-3 backdrop-blur-md sm:inset-x-5 sm:bottom-5 sm:p-4">
          <span className="grid h-10 w-10 flex-shrink-0 place-items-center rounded-xl bg-brand-gold-500 text-ink-950">
            <Navigation className="h-5 w-5" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-white">Home → Office</p>
            <p className="truncate text-xs text-slate-400">Shared ride · picking up 1 co-rider on the way</p>
          </div>
          <span className="hidden rounded-full bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-300 sm:inline">
            On route
          </span>
        </div>
      </motion.div>
      </div>

      {/* Floating cards */}
      <motion.div
        style={{ y: cardUp }}
        className="absolute -left-3 top-8 sm:-left-10 sm:top-12"
      >
        <div style={{ animationDelay: '1s' }} className="anim-rise flex items-center gap-2.5 rounded-2xl border border-white/[0.08] bg-ink-800/95 px-3.5 py-2.5 shadow-card-hover backdrop-blur">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-emerald-500/10">
            <BadgeCheck className="h-4 w-4 text-emerald-400" />
          </span>
          <div>
            <p className="text-xs font-semibold text-white">Verified driver</p>
            <p className="text-[11px] text-slate-400">Licence checked by our team</p>
          </div>
        </div>
      </motion.div>

      <motion.div
        style={{ y: cardDown }}
        className="absolute -right-3 top-[42%] sm:-right-8"
      >
        <div style={{ animationDelay: '1.2s' }} className="anim-rise flex items-center gap-2.5 rounded-2xl border border-white/[0.08] bg-ink-800/95 px-3.5 py-2.5 shadow-card-hover backdrop-blur">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-brand-gold-500/10">
            <UsersRound className="h-4 w-4 text-brand-gold-400" />
          </span>
          <div>
            <p className="text-xs font-semibold text-white">2 seats shared</p>
            <p className="text-[11px] text-slate-400">Fuel split, not profit</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

/** Top-down car marker, pointing along +x so rotate="auto" follows the road. */
function Car() {
  return (
    <g transform="translate(-14 -9)">
      <rect width="28" height="18" rx="6" fill="#F8FAFC" />
      <rect x="17" y="3" width="7" height="12" rx="2.5" fill="#1D232D" />
      <rect x="4" y="3" width="5" height="12" rx="2" fill="#1D232D" opacity="0.6" />
      <rect x="25" y="2" width="3" height="4" rx="1" fill="#FCD15A" />
      <rect x="25" y="12" width="3" height="4" rx="1" fill="#FCD15A" />
    </g>
  );
}

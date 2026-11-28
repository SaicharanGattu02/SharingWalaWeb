'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { ArrowRight, Menu, Smartphone, X } from 'lucide-react';
import { NAV_LINKS, SITE_CONFIG } from '@/lib/constants';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

const EASE = [0.22, 1, 0.36, 1] as const;

function isActive(pathname: string, href: string) {
  return href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);
}

export function Navbar() {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Thin reading-progress line under the header.
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 24, mass: 0.3 });

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        setScrolled(window.scrollY > 16);
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the menu whenever the page changes.
  useEffect(() => setOpen(false), [pathname]);

  // While the mobile menu is open: lock page scroll, Esc closes, focus moves in.
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    const t = window.setTimeout(() => firstLinkRef.current?.focus(), 120);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
      window.clearTimeout(t);
      toggleRef.current?.focus();
    };
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-3 sm:px-4 pt-3">
        <div
          className={cn(
            'mx-auto max-w-7xl rounded-2xl border transition-all duration-500 ease-brand',
            scrolled || open
              ? 'border-white/10 bg-[#0B0F17]/80 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.8)] backdrop-blur-xl'
              : 'border-transparent bg-transparent'
          )}
        >
          <div className={cn('flex items-center justify-between px-3 sm:px-5 transition-all duration-500', scrolled ? 'h-14' : 'h-16')}>
            {/* Brand */}
            <Link href="/" className="group flex items-center gap-2.5" aria-label={`${SITE_CONFIG.name} home`}>
              <span className="relative h-9 w-9 flex-shrink-0 transition-transform duration-500 ease-brand group-hover:rotate-[-6deg] group-hover:scale-105">
                <Image src="/images/logo.png" alt="" width={36} height={36} className="h-full w-full object-contain" priority />
              </span>
              <span className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-white">
                Sharing<span className="text-brand-gold-500">Wala</span>
              </span>
            </Link>

            {/* Desktop links with a sliding active / hover pill */}
            <nav aria-label="Main" className="hidden lg:block">
              <ul className="flex items-center gap-1" onMouseLeave={() => setHovered(null)}>
                {NAV_LINKS.map((link) => {
                  const active = isActive(pathname, link.href);
                  const highlight = hovered ? hovered === link.href : active;
                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        aria-current={active ? 'page' : undefined}
                        onMouseEnter={() => setHovered(link.href)}
                        className={cn(
                          'relative block rounded-full px-3.5 py-2 text-sm font-semibold transition-colors duration-300',
                          active ? 'text-slate-950' : highlight ? 'text-white' : 'text-slate-300'
                        )}
                      >
                        {active && (
                          <motion.span
                            layoutId={reduce ? undefined : 'nav-active'}
                            className="absolute inset-0 -z-10 rounded-full bg-brand-gold-500 shadow-glow-gold"
                            transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                          />
                        )}
                        {!active && highlight && (
                          <motion.span
                            layoutId={reduce ? undefined : 'nav-hover'}
                            className="absolute inset-0 -z-10 rounded-full bg-white/[0.07]"
                            transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                          />
                        )}
                        {link.name}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="flex items-center gap-2">
              <Button
                href="/download"
                size="sm"
                className="hidden sm:inline-flex"
                leftIcon={<Smartphone className="h-4 w-4" />}
              >
                Get the app
              </Button>
              <button
                ref={toggleRef}
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? 'Close menu' : 'Open menu'}
                className="relative grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-100 transition-colors hover:bg-white/[0.08] lg:hidden"
              >
                <AnimatePresence initial={false} mode="wait">
                  <motion.span
                    key={open ? 'close' : 'open'}
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                  </motion.span>
                </AnimatePresence>
              </button>
            </div>
          </div>

          {/* Reading progress */}
          <motion.div
            aria-hidden="true"
            style={{ scaleX: progress }}
            className={cn(
              'h-px origin-left bg-gradient-to-r from-brand-gold-500 via-brand-gold-400 to-emerald-400 transition-opacity duration-500',
              scrolled ? 'opacity-100' : 'opacity-0'
            )}
          />
        </div>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="backdrop"
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setOpen(false)}
            />
            <motion.nav
              key="sheet"
              id="mobile-menu"
              aria-label="Mobile"
              className="fixed inset-y-0 right-0 z-[45] flex w-[86%] max-w-sm flex-col border-l border-white/10 bg-[#0B0F17] px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-24 shadow-2xl lg:hidden"
              initial={reduce ? { opacity: 0 } : { x: '100%' }}
              animate={reduce ? { opacity: 1 } : { x: 0 }}
              exit={reduce ? { opacity: 0 } : { x: '100%' }}
              transition={{ duration: 0.45, ease: EASE }}
            >
              <div className="aurora opacity-60" aria-hidden="true" />
              <motion.ul
                className="relative flex flex-col gap-1"
                initial="hidden"
                animate="show"
                variants={{ hidden: {}, show: { transition: { staggerChildren: 0.05, delayChildren: 0.12 } } }}
              >
                {NAV_LINKS.map((link, i) => {
                  const active = isActive(pathname, link.href);
                  return (
                    <motion.li
                      key={link.href}
                      variants={{
                        hidden: { opacity: 0, x: 24 },
                        show: { opacity: 1, x: 0, transition: { duration: 0.4, ease: EASE } },
                      }}
                    >
                      <Link
                        ref={i === 0 ? firstLinkRef : undefined}
                        href={link.href}
                        aria-current={active ? 'page' : undefined}
                        className={cn(
                          'flex min-h-[52px] items-center justify-between rounded-xl px-4 font-display text-lg font-bold transition-colors',
                          active ? 'bg-brand-gold-500 text-slate-950' : 'text-slate-100 hover:bg-white/[0.06] active:bg-white/[0.1]'
                        )}
                      >
                        {link.name}
                        <ArrowRight className={cn('h-4 w-4', active ? 'opacity-80' : 'opacity-40')} />
                      </Link>
                    </motion.li>
                  );
                })}
              </motion.ul>

              <motion.div
                className="relative mt-auto space-y-3 pt-6"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.4, ease: EASE }}
              >
                <Button href="/download" size="lg" className="w-full" leftIcon={<Smartphone className="h-5 w-5" />}>
                  Download SharingWala
                </Button>
                <p className="text-center text-xs text-slate-500">Free on Android &amp; iOS</p>
              </motion.div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

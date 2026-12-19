'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { Car, ChevronDown, CircleParking, Home as HomeIcon, LifeBuoy, Mail, Map, Menu, Smartphone, X } from 'lucide-react';
import { NAV_MORE, NAV_PRIMARY, SITE_CONFIG } from '@/lib/constants';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';
import { ThemeSwitch, ThemeToggle } from '@/components/layout/ThemeToggle';
import { AccountMenu, MobileAccount } from '@/components/layout/AccountMenu';

const EASE = [0.22, 1, 0.36, 1] as const;
const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  '/rides': Car,
  '/stays': HomeIcon,
  '/parking': CircleParking,
  '/trip-planner': Map,
};
// Desktop bar: the services, then How it works; everything else sits under More.
const DESKTOP = [...NAV_PRIMARY, NAV_MORE[0]];
const MORE = NAV_MORE.slice(1);

function isActive(pathname: string, href: string) {
  return href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);
}

export function Navbar() {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const [more, setMore] = useState(false);
  const moreRef = useRef<HTMLLIElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Thin reading-progress line under the header.
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 160, damping: 28, mass: 0.3 });

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        setScrolled(window.scrollY > 12);
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the menus whenever the page changes.
  useEffect(() => {
    setOpen(false);
    setMore(false);
  }, [pathname]);

  useEffect(() => {
    if (!more) return;
    const onDown = (e: MouseEvent) => !moreRef.current?.contains(e.target as Node) && setMore(false);
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMore(false);
    document.addEventListener('mousedown', onDown);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      window.removeEventListener('keydown', onKey);
    };
  }, [more]);

  // Close the mobile menu if the window grows to desktop size.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1280px)');
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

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
    const toggle = toggleRef.current;
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
      window.clearTimeout(t);
      toggle?.focus();
    };
  }, [open]);

  const moreActive = MORE.some((l) => isActive(pathname, l.href));

  return (
    <>
      <header
        className={cn(
          'topbar fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-300 ease-brand',
          scrolled || open
            ? 'border-white/[0.07] bg-ink-950/80 backdrop-blur-xl backdrop-saturate-150'
            : 'border-transparent bg-transparent'
        )}
      >
        <div className="container-x flex h-16 items-center justify-between gap-4 lg:h-[72px]">
          {/* Brand */}
          <Link href="/" className="group flex flex-shrink-0 items-center gap-2.5" aria-label={`${SITE_CONFIG.name} home`}>
            <span className="relative h-8 w-8 flex-shrink-0 transition-transform duration-300 ease-brand group-hover:scale-105">
              <Image src="/images/logo.png" alt="" width={32} height={32} className="h-full w-full object-contain" priority />
            </span>
            <span className="font-display text-lg font-bold tracking-tight text-white">
              Sharing<span className="text-brand-gold-400">Wala</span>
            </span>
          </Link>

          {/* Desktop links */}
          <nav aria-label="Main" className="hidden xl:block">
            <ul className="flex items-center gap-0.5" onMouseLeave={() => setHovered(null)}>
              {DESKTOP.map((link) => {
                const active = isActive(pathname, link.href);
                return (
                  <li key={link.href}>
                    <Link
                      data-planner={link.href === "/trip-planner" || undefined} href={link.href}
                      aria-current={active ? 'page' : undefined}
                      onMouseEnter={() => setHovered(link.href)}
                      onFocus={() => setHovered(link.href)}
                      className={cn(
                        'relative block whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium transition-colors duration-200',
                        active || hovered === link.href ? 'text-white' : 'text-slate-400'
                      )}
                    >
                      {hovered === link.href && (
                        <motion.span
                          layoutId={reduce ? undefined : 'nav-hover'}
                          className="absolute inset-0 -z-10 rounded-full bg-white/[0.06]"
                          transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                        />
                      )}
                      {link.name}
                      {active && (
                        <span
                          aria-hidden="true"
                          className="absolute bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-brand-gold-500"
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
              <li ref={moreRef} className="relative">
                <button
                  type="button"
                  aria-expanded={more}
                  aria-haspopup="menu"
                  onClick={() => setMore((v) => !v)}
                  onMouseEnter={() => setHovered('more')}
                  className={cn(
                    'relative flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium transition-colors duration-200',
                    moreActive || more || hovered === 'more' ? 'text-white' : 'text-slate-400'
                  )}
                >
                  {hovered === 'more' && (
                    <motion.span
                      layoutId={reduce ? undefined : 'nav-hover'}
                      className="absolute inset-0 -z-10 rounded-full bg-white/[0.06]"
                      transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                    />
                  )}
                  More <ChevronDown className={cn('h-3.5 w-3.5 transition-transform', more && 'rotate-180')} aria-hidden="true" />
                </button>
                <AnimatePresence>
                  {more && (
                    <motion.ul
                      role="menu"
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.15 }}
                      className="absolute left-1/2 top-11 w-56 -translate-x-1/2 rounded-2xl border border-white/10 bg-ink-850 p-1.5 shadow-2xl"
                    >
                      {MORE.map((l) => (
                        <li key={l.href} role="none">
                          <Link
                            role="menuitem"
                            href={l.href}
                            aria-current={isActive(pathname, l.href) ? 'page' : undefined}
                            className={cn(
                              'flex min-h-[40px] items-center rounded-xl px-3 text-sm font-medium hover:bg-white/[0.06] hover:text-white',
                              isActive(pathname, l.href) ? 'text-brand-gold-400' : 'text-slate-300'
                            )}
                          >
                            {l.name}
                          </Link>
                        </li>
                      ))}
                    </motion.ul>
                  )}
                </AnimatePresence>
              </li>
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Link href="/trip-planner" className="mobile-planner xl:hidden">Plan a trip</Link>
            <ThemeToggle className="hidden sm:grid" />
            <AccountMenu />
            <Button href="/download" size="sm" className="hidden md:inline-flex" leftIcon={<Smartphone className="h-4 w-4" />}>
              Get the app
            </Button>
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="relative grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-slate-100 transition-colors hover:bg-white/[0.08] xl:hidden"
            >
              <AnimatePresence initial={false} mode="wait">
                <motion.span
                  key={open ? 'close' : 'open'}
                  initial={reduce ? false : { rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={reduce ? { opacity: 0 } : { rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.18 }}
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
            'absolute inset-x-0 -bottom-px h-px origin-left bg-brand-gold-500/70 transition-opacity duration-300',
            scrolled ? 'opacity-100' : 'opacity-0'
          )}
        />
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            id="mobile-menu"
            className="fixed inset-x-0 bottom-0 top-16 z-40 lg:top-[72px] overflow-y-auto bg-ink-950/95 backdrop-blur-xl xl:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <nav aria-label="Mobile" className="container-x flex min-h-full flex-col pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-4">
              <ul className="grid grid-cols-2 gap-2">
                {NAV_PRIMARY.map((link, i) => {
                  const Icon = ICONS[link.href] ?? Map;
                  const active = isActive(pathname, link.href);
                  return (
                    <li key={link.href}>
                      <Link
                        ref={i === 0 ? firstLinkRef : undefined}
                        href={link.href}
                        aria-current={active ? 'page' : undefined}
                        className={cn(
                          'flex h-full flex-col gap-3 rounded-2xl border p-4 transition-colors',
                          active ? 'border-brand-gold-500/50 bg-brand-gold-500/10' : 'border-white/[0.08] bg-ink-850 active:bg-white/[0.06]'
                        )}
                      >
                        <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-gold-500/15 text-brand-gold-400">
                          <Icon className="h-5 w-5" />
                        </span>
                        <span>
                          <span className="block font-display text-lg font-bold text-white">{link.name}</span>
                          <span className="text-xs text-slate-400">{link.blurb}</span>
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>

              <motion.ul
                className="mt-4 flex flex-col"
                initial="hidden"
                animate="show"
                variants={{ hidden: {}, show: { transition: { staggerChildren: reduce ? 0 : 0.03 } } }}
              >
                {[{ name: 'Home', href: '/' }, ...NAV_MORE].map((link) => {
                  const active = isActive(pathname, link.href);
                  return (
                    <motion.li
                      key={link.href}
                      variants={{
                        hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 8 },
                        show: { opacity: 1, y: 0, transition: { duration: 0.3, ease: EASE } },
                      }}
                      className="border-b border-white/[0.06]"
                    >
                      <Link
                        href={link.href}
                        aria-current={active ? 'page' : undefined}
                        className={cn(
                          'flex min-h-[52px] items-center justify-between text-base font-semibold transition-colors',
                          active ? 'text-brand-gold-400' : 'text-slate-200 active:text-white'
                        )}
                      >
                        {link.name}
                        {active && <span className="h-1.5 w-1.5 rounded-full bg-brand-gold-500" aria-hidden="true" />}
                      </Link>
                    </motion.li>
                  );
                })}
              </motion.ul>

              <div className="mt-6 space-y-3">
                <MobileAccount />
                <ThemeSwitch />
              </div>

              <a
                href={`mailto:${SITE_CONFIG.supportEmail}`}
                className="mt-3 flex min-h-[48px] items-center gap-2 rounded-xl border border-white/[0.08] bg-ink-850 px-4 text-sm font-medium text-slate-200"
              >
                <Mail className="h-4 w-4 text-slate-400" aria-hidden="true" /> {SITE_CONFIG.supportEmail}
                <LifeBuoy className="ml-auto h-4 w-4 text-slate-500" aria-hidden="true" />
              </a>

              <div className="mt-auto space-y-3 pt-8">
                <Button href="/download" size="lg" className="w-full" leftIcon={<Smartphone className="h-5 w-5" />}>
                  Download SharingWala
                </Button>
                <p className="text-center text-xs text-slate-500">Free on Android &amp; iOS</p>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

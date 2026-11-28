import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { SITE_CONFIG, FOOTER_NAV } from '@/lib/constants';
import { ArrowUpRight, Mail, Phone, ShieldCheck, Smartphone } from 'lucide-react';
import { RouteLine } from '@/components/motion/RouteLine';
import { Button } from '@/components/ui/Button';

const COLUMNS: { title: string; links: { name: string; href: string }[] }[] = [
  { title: 'Product & App', links: FOOTER_NAV.product },
  { title: 'Help & Resources', links: FOOTER_NAV.support },
  { title: 'Legal & Trust', links: FOOTER_NAV.legal },
];

const SOCIALS: { name: string; href: string }[] = [
  { name: 'Twitter / X', href: SITE_CONFIG.socials.twitter },
  { name: 'LinkedIn', href: SITE_CONFIG.socials.linkedin },
  { name: 'Instagram', href: SITE_CONFIG.socials.instagram },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="grain relative overflow-hidden border-t border-white/[0.06] bg-[#080C14] text-slate-300">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-40 w-3/4 -translate-x-1/2 rounded-full bg-brand-gold-500/[0.06] blur-[100px]"
      />

      <div className="container-x relative z-10 pt-16 pb-10">
        {/* Brand line */}
        <div className="flex flex-col gap-6 border-b border-white/[0.06] pb-10 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-2.5" aria-label={`${SITE_CONFIG.name} home`}>
              <span className="relative h-10 w-10 flex-shrink-0">
                <Image src="/images/logo.png" alt="" width={40} height={40} className="h-full w-full object-contain" />
              </span>
              <span className="font-display text-2xl font-extrabold tracking-tight text-white">
                Sharing<span className="text-brand-gold-500">Wala</span>
              </span>
            </Link>
            <RouteLine className="hidden h-6 w-32 sm:block" />
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <p className="text-sm text-slate-400">{SITE_CONFIG.tagline}</p>
            <Button href="/download" size="sm" leftIcon={<Smartphone className="h-4 w-4" />}>
              Get the app
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-10 py-12 sm:grid-cols-2 lg:grid-cols-5 lg:gap-8">
          {/* About + contact */}
          <div className="space-y-5 sm:col-span-2">
            <p className="max-w-sm text-sm leading-relaxed text-slate-400">
              The smart, community-powered carpool &amp; bikepool platform built for verified daily workplace
              professionals. Cut fuel expenses, beat urban traffic, and travel safely with trusted peers.
            </p>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <ShieldCheck className="mt-0.5 h-4 w-4 flex-shrink-0 text-brand-gold-500" aria-hidden="true" />
                <span>Admin KYC Verified Drivers &amp; Real-time Shake SOS Protection</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 flex-shrink-0 text-brand-carpool-emerald" aria-hidden="true" />
                <a href={`mailto:${SITE_CONFIG.supportEmail}`} className="transition-colors hover:text-white">
                  {SITE_CONFIG.supportEmail}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 flex-shrink-0 text-brand-gold-500" aria-hidden="true" />
                <span>
                  In an emergency: use in-app SOS or call{" "}
                  <a href="tel:112" className="font-semibold text-white underline-offset-2 hover:underline">112</a>
                </span>
              </li>
            </ul>
            <ul className="flex flex-wrap gap-2" aria-label="Social media">
              {SOCIALS.map((s) => (
                <li key={s.name}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] px-3.5 text-xs font-semibold text-slate-300 transition-colors duration-300 hover:border-brand-gold-500/40 hover:text-white"
                  >
                    {s.name}
                    <ArrowUpRight className="h-3 w-3 opacity-60" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {COLUMNS.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="mb-4 font-display text-sm font-bold uppercase tracking-[0.14em] text-white">{col.title}</h3>
              <ul className="space-y-1">
                {col.links.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="group inline-flex min-h-[36px] items-center gap-1 text-sm text-slate-400 transition-colors duration-300 hover:text-brand-gold-400"
                    >
                      <span className="relative">
                        {item.name}
                        <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-brand-gold-500 transition-all duration-300 ease-brand group-hover:w-full" />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Regulatory notice */}
        <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5 text-xs leading-relaxed text-slate-500">
          <p>
            <strong className="text-slate-400">Regulatory &amp; Non-Commercial Notice:</strong> SharingWala is a
            peer-to-peer ride-sharing and cost-pooling technology network. SharingWala is not a commercial taxi
            operator, licensed cab aggregator, or common carrier. Hosts and commuters voluntarily share direct fuel
            and toll expenses within government peer-to-peer carpooling guidelines.
          </p>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] pt-6 text-xs text-slate-500 sm:flex-row">
          <p>
            &copy; {currentYear} {SITE_CONFIG.legalName}. All rights reserved.
          </p>
          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {[
              { name: 'Privacy', href: '/privacy' },
              { name: 'Terms', href: '/terms' },
              { name: 'Cookies', href: '/cookies' },
              { name: 'Data Deletion', href: '/account-deletion' },
            ].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition-colors hover:text-white">
                  {l.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

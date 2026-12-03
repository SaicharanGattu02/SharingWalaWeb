import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { SITE_CONFIG, FOOTER_NAV } from '@/lib/constants';
import { ArrowUpRight, Mail, Phone, Smartphone } from 'lucide-react';
import { Button } from '@/components/ui/Button';

const COLUMNS: { title: string; links: { name: string; href: string }[] }[] = [
  { title: 'Product', links: FOOTER_NAV.product },
  { title: 'Help', links: FOOTER_NAV.support },
  { title: 'Legal', links: FOOTER_NAV.legal },
];

const SOCIALS: { name: string; href: string }[] = [
  { name: 'X (Twitter)', href: SITE_CONFIG.socials.twitter },
  { name: 'LinkedIn', href: SITE_CONFIG.socials.linkedin },
  { name: 'Instagram', href: SITE_CONFIG.socials.instagram },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/[0.07] bg-ink-900 text-slate-400">
      <div className="container-x pb-10 pt-16 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_2fr] lg:gap-16">
          {/* Brand + contact */}
          <div className="max-w-sm">
            <Link href="/" className="inline-flex items-center gap-2.5" aria-label={`${SITE_CONFIG.name} home`}>
              <span className="relative h-9 w-9 flex-shrink-0">
                <Image src="/images/logo.png" alt="" width={36} height={36} className="h-full w-full object-contain" />
              </span>
              <span className="font-display text-xl font-bold tracking-tight text-white">
                Sharing<span className="text-brand-gold-400">Wala</span>
              </span>
            </Link>
            <p className="mt-5 text-sm leading-relaxed">
              Carpool and bikepool with verified commuters going your way. Share empty seats, split only the fuel,
              and travel with safety built in.
            </p>

            <ul className="mt-6 space-y-3 text-sm">
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.supportEmail}`}
                  className="inline-flex min-h-[32px] items-center gap-2.5 transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 text-slate-500" aria-hidden="true" />
                  {SITE_CONFIG.supportEmail}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 flex-shrink-0 text-slate-500" aria-hidden="true" />
                <span>
                  Emergency? Use in-app SOS or call{' '}
                  <a href="tel:112" className="font-semibold text-white underline-offset-2 hover:underline">
                    112
                  </a>
                </span>
              </li>
            </ul>

            <div className="mt-7">
              <Button href="/download" size="sm" leftIcon={<Smartphone className="h-4 w-4" />}>
                Get the app
              </Button>
            </div>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            {COLUMNS.map((col) => (
              <nav key={col.title} aria-label={col.title}>
                <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">{col.title}</h3>
                <ul className="space-y-1">
                  {col.links.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="inline-flex min-h-[34px] items-center text-sm text-slate-300 transition-colors duration-200 hover:text-white"
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        {/* Regulatory notice */}
        <p className="mt-14 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5 text-xs leading-relaxed text-slate-500">
          <strong className="font-semibold text-slate-400">Non-commercial notice:</strong> SharingWala is a
          peer-to-peer ride-sharing and cost-pooling platform. It is not a taxi operator, cab aggregator or common
          carrier. Hosts and co-riders voluntarily share fuel and toll costs within peer-to-peer carpooling guidelines.
        </p>

        {/* Bottom bar */}
        <div className="mt-8 flex flex-col-reverse items-center justify-between gap-5 border-t border-white/[0.06] pt-6 text-xs text-slate-500 md:flex-row">
          <p>
            &copy; {currentYear} {SITE_CONFIG.legalName}. All rights reserved.
          </p>
          <ul className="flex flex-wrap items-center justify-center gap-2" aria-label="Social media">
            {SOCIALS.map((s) => (
              <li key={s.name}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[36px] items-center gap-1 rounded-full border border-white/[0.08] px-3 text-xs font-medium text-slate-400 transition-colors hover:border-white/20 hover:text-white"
                >
                  {s.name}
                  <ArrowUpRight className="h-3 w-3 opacity-60" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

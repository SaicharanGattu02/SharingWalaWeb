import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { SITE_CONFIG, FOOTER_NAV } from '@/lib/constants';
import {
  Car,
  ShieldCheck,
  Mail,
  Phone,
  Heart,
  ArrowUpRight,
  MapPin,
  Lock,
} from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-dark-surface border-t border-brand-dark-border text-slate-300 pt-16 pb-12 relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-brand-gold-500/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 mb-12">
          {/* Column 1: Brand Identity & Safety Statement */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="relative w-9 h-9 flex-shrink-0">
                <Image
                  src="/images/logo.png"
                  alt="SharingWala Logo"
                  width={36}
                  height={36}
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="text-xl font-black tracking-tight text-white">
                Sharing<span className="text-brand-gold-500">Wala</span>
              </span>
            </Link>

            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              The smart, community-powered carpool & bikepool platform built for
              verified daily workplace professionals. Cut fuel expenses, beat
              urban traffic, and travel safely with trusted peers.
            </p>

            <div className="pt-2 space-y-2 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-brand-gold-500 flex-shrink-0" />
                <span>Admin KYC Verified Drivers & Real-time Shake SOS Protection</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-brand-carpool-emerald flex-shrink-0" />
                <a
                  href={`mailto:${SITE_CONFIG.supportEmail}`}
                  className="hover:text-white transition-colors underline"
                >
                  {SITE_CONFIG.supportEmail}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-brand-gold-500 flex-shrink-0" />
                <span>Safety Emergency Helpline: {SITE_CONFIG.safetyHelpline}</span>
              </div>
            </div>
          </div>

          {/* Column 2: Product & App */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Product & App
            </h3>
            <ul className="space-y-2.5 text-sm">
              {FOOTER_NAV.product.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-slate-400 hover:text-brand-gold-400 transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Help & Community */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Help & Resources
            </h3>
            <ul className="space-y-2.5 text-sm">
              {FOOTER_NAV.support.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-slate-400 hover:text-brand-gold-400 transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Legal & Compliance */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Legal & Trust
            </h3>
            <ul className="space-y-2.5 text-sm">
              {FOOTER_NAV.legal.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-slate-400 hover:text-brand-gold-400 transition-colors flex items-center gap-1 group"
                  >
                    <span>{item.name}</span>
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Regulatory & Safety Notice Box */}
        <div className="border-t border-brand-dark-border pt-8 pb-6 text-xs text-slate-500 leading-relaxed">
          <p>
            <strong>Regulatory & Non-Commercial Notice:</strong> SharingWala is a
            peer-to-peer ride-sharing and cost-pooling technology network.
            SharingWala is not a commercial taxi operator, licensed cab aggregator, or
            common carrier. Hosts and commuters voluntarily share direct fuel and
            toll expenses within government peer-to-peer carpooling guidelines.
          </p>
        </div>

        {/* Bottom Bar: Copyright & Attribution */}
        <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <div className="flex items-center gap-2">
            <span>
              &copy; {currentYear} {SITE_CONFIG.legalName}. All rights reserved.
            </span>
          </div>

          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-white transition-colors">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms
            </Link>
            <Link href="/cookies" className="hover:text-white transition-colors">
              Cookies
            </Link>
            <Link href="/account-deletion" className="hover:text-white transition-colors">
              Data Deletion
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}


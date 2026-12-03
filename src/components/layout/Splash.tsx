/* eslint-disable @next/next/no-img-element */
import React from 'react';

/**
 * Brand mark used by the first-load splash and the page-change loader:
 * the logo on an ink tile, with a gold route drawing underneath.
 * Pure markup + CSS (see .brand-loader in globals.css), so it shows before
 * any JavaScript runs.
 */
export function BrandLoader({ label = 'Loading SharingWala' }: { label?: string }) {
  return (
    <div className="brand-loader" role="status" aria-live="polite">
      <span className="brand-loader__tile">
        <img src="/images/logo.png" alt="" width={40} height={40} className="brand-loader__logo" />
      </span>
      <svg className="brand-loader__route" viewBox="0 0 160 24" fill="none" aria-hidden="true">
        <path className="brand-loader__track" d="M8 16 C 44 2, 76 26, 112 10 S 148 8, 152 8" pathLength={1} />
        <path className="brand-loader__path" d="M8 16 C 44 2, 76 26, 112 10 S 148 8, 152 8" pathLength={1} />
        <circle className="brand-loader__start" cx="8" cy="16" r="3" />
        <circle className="brand-loader__end" cx="152" cy="8" r="3.5" />
      </svg>
      <span className="brand-loader__word">
        Sharing<span>Wala</span>
      </span>
      <span className="sr-only">{label}</span>
    </div>
  );
}

/**
 * Full-screen splash for the first page load of a visit. Hidden by default;
 * the inline script in layout.tsx shows it (html.splash) only when JavaScript
 * runs, once per browser session, and removes it as soon as the page has
 * loaded (at most ~2 s), so it never blocks content.
 */
export function Splash() {
  return (
    <div className="site-splash" aria-hidden="true">
      <BrandLoader />
    </div>
  );
}

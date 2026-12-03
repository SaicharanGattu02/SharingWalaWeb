import type { Config } from 'tailwindcss';

/**
 * SharingWala design tokens.
 *
 * One deep-slate neutral scale, one amber accent used sparingly (primary
 * actions and key highlights), and emerald only for success / savings.
 * The carpool / bikepool keys are kept for existing markup but point at the
 * same restrained palette so pages stay visually consistent.
 */
const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#07090D', // page background
          900: '#0B0E13', // alternate section background
          850: '#10141B', // card
          800: '#151A22', // raised card / input
          700: '#1D232D', // hover
          600: '#2A313D', // strong border
        },
        brand: {
          gold: {
            50: '#FFFAEB',
            100: '#FEF0C7',
            200: '#FDE08A',
            300: '#FCD15A',
            400: '#FAC232',
            500: '#F5B00B', // primary accent
            600: '#D99206',
            700: '#B46F09',
            800: '#92560E',
            900: '#78470F',
          },
          carpool: {
            light: '#FFFAEB',
            DEFAULT: '#F5B00B',
            emerald: '#FAC232',
            dark: '#D99206',
          },
          bikepool: {
            light: '#F1F5F9',
            DEFAULT: '#CBD5E1',
            sapphire: '#E2E8F0',
            dark: '#94A3B8',
          },
          dark: {
            bg: '#07090D',
            card: '#10141B',
            cardHover: '#151A22',
            border: '#222833',
            surface: '#0B0E13',
          },
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'var(--font-sans)', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        // Kept names (used across pages) but no coloured glows any more.
        'glow-gold': '0 12px 32px -16px rgba(245, 176, 11, 0.35)',
        'glow-emerald': '0 12px 32px -16px rgba(0, 0, 0, 0.6)',
        'glow-blue': '0 12px 32px -16px rgba(0, 0, 0, 0.6)',
        card: 'inset 0 1px 0 rgba(255,255,255,0.04), 0 1px 2px rgba(0,0,0,0.4), 0 16px 32px -24px rgba(0,0,0,0.8)',
        'card-hover':
          'inset 0 1px 0 rgba(255,255,255,0.06), 0 2px 4px rgba(0,0,0,0.4), 0 28px 56px -28px rgba(0,0,0,0.9)',
        lift: '0 40px 80px -40px rgba(0,0,0,0.9), 0 0 0 1px rgba(255,255,255,0.06)',
      },
      keyframes: {
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        float: { '0%, 100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-6px)' } },
        shimmer: { from: { backgroundPosition: '200% 0' }, to: { backgroundPosition: '-200% 0' } },
        aurora: {
          '0%, 100%': { transform: 'translate3d(0,0,0)' },
          '50%': { transform: 'translate3d(0,0,0)' },
        },
        'route-dash': { to: { strokeDashoffset: '-24' } },
        ping: { '75%, 100%': { transform: 'scale(2.2)', opacity: '0' } },
        'logo-pulse': {
          '0%, 100%': { transform: 'scale(1)', opacity: '1' },
          '50%': { transform: 'scale(0.94)', opacity: '0.7' },
        },
      },
      animation: {
        marquee: 'marquee 40s linear infinite',
        float: 'float 7s ease-in-out infinite',
        shimmer: 'shimmer 2.2s linear infinite',
        aurora: 'aurora 18s ease-in-out infinite',
        'route-dash': 'route-dash 1.6s linear infinite',
        'soft-ping': 'ping 2.4s cubic-bezier(0, 0, 0.2, 1) infinite',
        'logo-pulse': 'logo-pulse 1.6s ease-in-out infinite',
      },
      transitionTimingFunction: {
        brand: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};

export default config;

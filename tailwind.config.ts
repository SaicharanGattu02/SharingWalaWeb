import type { Config } from 'tailwindcss';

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
        brand: {
          gold: {
            50: '#FFFBEB',
            100: '#FEF3C7',
            200: '#FDE68A',
            300: '#FCD34D',
            400: '#FBBF24',
            500: '#FFC107', // Core Warm Luxury Amber Gold
            600: '#D97706', // Rich Dark Gold
            700: '#B45309',
            800: '#92400E',
            900: '#78350F',
          },
          carpool: {
            light: '#ECFDF5',
            DEFAULT: '#059669',
            emerald: '#10B981',
            dark: '#047857',
          },
          bikepool: {
            light: '#EFF6FF',
            DEFAULT: '#2563EB',
            sapphire: '#3B82F6',
            dark: '#1D4ED8',
          },
          dark: {
            bg: '#0B0F17',
            card: '#151D2A',
            cardHover: '#1E293B',
            border: '#263346',
            surface: '#0F172A',
          },
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'Figtree', 'system-ui', 'sans-serif'],
        // Headings: characterful grotesque for a recognisable brand voice.
        display: ['var(--font-display)', 'var(--font-sans)', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'glow-gold': '0 0 35px -5px rgba(255, 193, 7, 0.25)',
        'glow-emerald': '0 0 35px -5px rgba(16, 185, 129, 0.25)',
        'glow-blue': '0 0 35px -5px rgba(37, 99, 235, 0.25)',
        card: 'inset 0 1px 0 rgba(255,255,255,0.06), 0 20px 40px -24px rgba(0,0,0,0.7)',
        'card-hover':
          'inset 0 1px 0 rgba(255,255,255,0.08), 0 30px 60px -28px rgba(0,0,0,0.85), 0 0 0 1px rgba(255,193,7,0.25)',
      },
      keyframes: {
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        float: { '0%, 100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } },
        shimmer: { from: { backgroundPosition: '200% 0' }, to: { backgroundPosition: '-200% 0' } },
        aurora: {
          '0%, 100%': { transform: 'translate3d(0,0,0) scale(1)' },
          '50%': { transform: 'translate3d(4%,-3%,0) scale(1.08)' },
        },
        'route-dash': { to: { strokeDashoffset: '-24' } },
      },
      animation: {
        marquee: 'marquee 40s linear infinite',
        float: 'float 6s ease-in-out infinite',
        shimmer: 'shimmer 2.2s linear infinite',
        aurora: 'aurora 18s ease-in-out infinite',
        'route-dash': 'route-dash 1.2s linear infinite',
      },
      transitionTimingFunction: {
        // One shared easing curve for the whole site.
        brand: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};

export default config;

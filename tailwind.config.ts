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
        sans: ['var(--font-sans)', 'Figtree', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'glow-gold': '0 0 35px -5px rgba(255, 193, 7, 0.25)',
        'glow-emerald': '0 0 35px -5px rgba(16, 185, 129, 0.25)',
        'glow-blue': '0 0 35px -5px rgba(37, 99, 235, 0.25)',
      },
    },
  },
  plugins: [],
};

export default config;


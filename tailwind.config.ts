import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-inter)', 'ui-sans-serif', 'system-ui'],
        serif: ['var(--font-instrument)', 'ui-serif', 'Georgia'],
      },
      colors: {
        brand: {
          50:  '#f3eefd',
          100: '#e6ddfb',
          200: '#cdbbf6',
          300: '#b399f1',
          400: '#9a77ec',
          500: '#5328D3',
          600: '#4720b0',
          700: '#371988',
          800: '#28125f',
          900: '#190b3c',
        },
        ink: {
          50:  '#fafafa',
          100: '#f5f5f5',
          200: '#e7e7e7',
          300: '#d1d1d1',
          400: '#a3a3a3',
          500: '#737373',
          600: '#525252',
          700: '#404040',
          800: '#262626',
          900: '#171717',
          950: '#0a0a0a',
        },
      },
      boxShadow: {
        soft: '0 1px 2px rgba(16,24,40,.04), 0 4px 16px rgba(16,24,40,.06)',
        lift: '0 8px 24px -8px rgba(16,24,40,.18), 0 2px 6px rgba(16,24,40,.06)',
        glow: '0 12px 40px -10px rgba(83,40,211,.45)',
      },
      keyframes: {
        marquee: {
          from: { transform: 'translateX(0)' },
          to:   { transform: 'translateX(-50%)' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(12px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '200% 0' },
          '100%': { backgroundPosition: '-200% 0' },
        },
      },
      animation: {
        marquee: 'marquee 40s linear infinite',
        'fade-up': 'fadeUp .5s cubic-bezier(.2,.7,.2,1) both',
        shimmer: 'shimmer 1.4s infinite',
      },
    },
  },
  plugins: [],
};

export default config;

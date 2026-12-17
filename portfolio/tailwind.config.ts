import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#07080f',
        surface: '#0e1020',
        line: 'rgba(255,255,255,0.08)',
        brand: { blue: '#4f8cff', purple: '#8b5cf6' },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'var(--font-inter)', 'sans-serif'],
      },
      keyframes: {
        fadeUp: { from: { opacity: '0', transform: 'translateY(22px)' }, to: { opacity: '1', transform: 'none' } },
        fadeIn: { from: { opacity: '0' }, to: { opacity: '1' } },
        slideDown: { from: { opacity: '0', transform: 'translateY(-100%)' }, to: { opacity: '1', transform: 'none' } },
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-12px)' } },
        blink: { '50%': { opacity: '0' } },
        loader: { '0%': { opacity: '1' }, '70%': { opacity: '1' }, '100%': { opacity: '0', visibility: 'hidden' } },
        bar: { from: { transform: 'scaleX(0)' }, to: { transform: 'scaleX(1)' } },
        spinSlow: { to: { transform: 'rotate(360deg)' } },
        pulseRing: { '0%': { transform: 'scale(1)', opacity: '.6' }, '100%': { transform: 'scale(2.2)', opacity: '0' } },
        gradientX: { '0%,100%': { backgroundPosition: '0% 50%' }, '50%': { backgroundPosition: '100% 50%' } },
        wordIn: { from: { opacity: '0', transform: 'translateY(60%) rotate(4deg)' }, to: { opacity: '1', transform: 'none' } },
      },
      animation: {
        'fade-up': 'fadeUp .8s cubic-bezier(.22,1,.36,1) both',
        'fade-in': 'fadeIn 1s ease both',
        'slide-down': 'slideDown .7s cubic-bezier(.22,1,.36,1) both',
        float: 'float 6s ease-in-out infinite',
        blink: 'blink 1s step-end infinite',
        loader: 'loader 1s ease forwards',
        bar: 'bar .9s cubic-bezier(.22,1,.36,1) forwards',
        'spin-slow': 'spinSlow 14s linear infinite',
        'pulse-ring': 'pulseRing 2s ease-out infinite',
        'gradient-x': 'gradientX 6s ease infinite',
        'word-in': 'wordIn .8s cubic-bezier(.22,1,.36,1) both',
      },
    },
  },
  plugins: [],
};
export default config;

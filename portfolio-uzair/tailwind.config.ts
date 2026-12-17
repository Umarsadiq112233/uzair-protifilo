import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#08070a',
        surface: '#120d08',
        line: 'rgba(255,255,255,0.08)',
        brand: { amber: '#f59e0b', orange: '#ea580c' },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'var(--font-inter)', 'sans-serif'],
      },
      keyframes: {
        fadeUp: { from: { opacity: '0', transform: 'translateY(22px)' }, to: { opacity: '1', transform: 'none' } },
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-12px)' } },
        blink: { '50%': { opacity: '0' } },
        loader: { '0%': { opacity: '1' }, '70%': { opacity: '1' }, '100%': { opacity: '0', visibility: 'hidden' } },
        bar: { from: { transform: 'scaleX(0)' }, to: { transform: 'scaleX(1)' } },
      },
      animation: {
        'fade-up': 'fadeUp .8s cubic-bezier(.22,1,.36,1) both',
        float: 'float 6s ease-in-out infinite',
        blink: 'blink 1s step-end infinite',
        loader: 'loader 1s ease forwards',
        bar: 'bar .9s cubic-bezier(.22,1,.36,1) forwards',
      },
    },
  },
  plugins: [],
};
export default config;

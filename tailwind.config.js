/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'Manrope', 'Inter', 'sans-serif'],
      },
      colors: {
        navy: {
          950: '#080D1C',
          900: '#101A33',
        },
        app: {
          bg: 'rgb(var(--bg) / <alpha-value>)',
          subtle: 'rgb(var(--bg-subtle) / <alpha-value>)',
          surface: 'rgb(var(--surface) / <alpha-value>)',
          'surface-2': 'rgb(var(--surface-2) / <alpha-value>)',
          elevated: 'rgb(var(--bg-elevated) / <alpha-value>)',
          border: 'rgb(var(--border) / <alpha-value>)',
          'border-strong': 'rgb(var(--border-strong) / <alpha-value>)',
          text: 'rgb(var(--text) / <alpha-value>)',
          muted: 'rgb(var(--text-muted) / <alpha-value>)',
          subtle: 'rgb(var(--text-subtle) / <alpha-value>)',
        },
        brand: {
          primary: 'rgb(var(--primary) / <alpha-value>)',
          600: 'rgb(var(--primary-600) / <alpha-value>)',
          soft: 'rgb(var(--primary-soft) / <alpha-value>)',
          accent: 'rgb(var(--accent) / <alpha-value>)',
          'accent-soft': 'rgb(var(--accent-soft) / <alpha-value>)',
        },
      },
      boxShadow: {
        soft: '0 1px 2px rgb(8 13 28 / 0.04), 0 6px 20px rgb(8 13 28 / 0.06)',
        float: '0 12px 44px rgb(8 13 28 / 0.14)',
        glow: '0 0 0 1px rgb(var(--primary) / 0.18), 0 8px 32px rgb(var(--primary) / 0.22)',
      },
      animation: {
        float: 'floaty 6s ease-in-out infinite',
        'pulse-slow': 'pulseSlow 4s ease-in-out infinite',
        aurora: 'auroraShift 24s linear infinite',
        orbit: 'orbitSpin 28s linear infinite',
      },
    },
  },
  plugins: [],
};

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          900: '#0a0e1a',
          800: '#111827',
          700: '#1a1f36',
          600: '#252b45',
        },
        gold: {
          DEFAULT: '#D4AF37',
          light: '#F0D77A',
          dark: '#A68B2A',
        },
      },
      fontFamily: {
        display: ['"Noto Serif SC"', 'serif'],
        sans: ['"Noto Sans SC"', 'system-ui', 'sans-serif'],
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
};

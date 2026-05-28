import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        tan: {
          50: '#faf8f3',
          100: '#f5f1e8',
          200: '#ede7d9',
          300: '#e0d4c1',
          400: '#c9b59f',
          500: '#b8a186',
          600: '#a0886f',
          700: '#8a6f57',
          800: '#6b5645',
          900: '#4a3c2e',
        },
        gold: '#d4af37',
        'gold-light': '#e8c547',
      },
    },
  },
  plugins: [],
};

export default config;

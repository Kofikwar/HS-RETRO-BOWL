/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './index.html',
    './*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './services/**/*.{ts,tsx}',
  ],
  safelist: ['max-w-xl', 'max-w-2xl', 'max-w-3xl', 'max-w-4xl', 'max-w-full'],
  theme: {
    extend: {
      fontFamily: {
        'press-start': ['"Press Start 2P"', 'cursive'],
        mono: ['"Roboto Mono"', 'monospace'],
      },
      colors: {
        background: '#1a2a1a',
        primary: '#f2a34f',
        secondary: '#4f8a4f',
        tertiary: '#d4cba9',
        'text-main': '#e0e0e0',
        'text-dark': '#111111',
      },
    },
  },
  plugins: [],
};
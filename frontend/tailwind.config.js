/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#fbf8f5',
          100: '#f5efe9',
          200: '#ebdccf',
          300: '#dbc2ad',
          400: '#c7a387',
          500: '#b88969',
          600: '#aa7456',
          700: '#8d5d45',
          800: '#734c3c',
          900: '#5e3f33',
          950: '#34211a',
        },
        slate: {
          850: '#151f30',
          950: '#0b111e',
        },
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        serif: ['Playfair Display', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
};

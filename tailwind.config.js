/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: '#00D9FF',
        ink: '#0a0a0a',
        paper: '#f5f5f3',
        muted: '#474747',
        line: '#e6e6e3',
      },
      fontFamily: {
        sans: ['"Heebo Variable"', 'Heebo', '"Arial Hebrew"', 'Arial', 'sans-serif'],
        display: ['"Heebo Variable"', 'Heebo', '"Arial Hebrew"', 'Arial', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(10,10,10,0.04), 0 8px 30px -12px rgba(10,10,10,0.12)',
        lift: '0 2px 4px rgba(10,10,10,0.06), 0 24px 50px -18px rgba(10,10,10,0.28)',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './index.html',
    './about/**/*.html',
    './speisekarte/index.html',
    './js/**/*.js'
  ],
  theme: {
    extend: {
      colors: {
        'brand-red': '#D5391E',
        'brand-gold': '#F38A57',
        'brand-gold-light': '#FFAB75',
        'brand-cream': '#FFF5E3',
        'brand-warm': '#F5E6D0',
        'brand-dark': '#120F0C',
        'brand-surface': '#1C1612',
        'brand-surface-2': '#241B14',
        'brand-muted': '#D9C6B3'
      },
      fontFamily: {
        display: ['"Bodoni Moda"', 'serif'],
        serif: ['"Bodoni Moda"', 'serif'],
        sans: ['Jost', 'sans-serif']
      }
    }
  },
  plugins: []
};

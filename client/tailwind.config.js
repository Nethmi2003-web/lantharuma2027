/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        midnight: '#10111A',
        charcoal: '#25212A',
        gold: {
          DEFAULT: '#C49A55',
          light: '#D9B877',
          dark: '#9A7440',
        },
        ivory: '#E9D7B5',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        body: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.{html,js}"],
  theme: {
    extend: {
      colors: {
        'mafood-green': '#4CAF50', // Example green, will refine
        'mafood-orange': '#FF9800', // Example orange
        'mafood-dark': '#333333',
        'mafood-light': '#F5F5F5',
      },
      fontFamily: {
        sans: ['Outfit', 'sans-serif'],
        serif: ['Merriweather', 'serif'],
      },
    },
  },
  plugins: [],
}

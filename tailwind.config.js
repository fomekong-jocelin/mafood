/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.{html,js}"],
  theme: {
    extend: {
      colors: {
        'mafood-green': '#4CAF50', // Keeping existing green as secondary/nature
        'mafood-orange': '#FF7800', // Munfirm Primary Orange
        'mafood-dark': '#333333',
        'mafood-light': '#F5F5F5',
      },
      fontFamily: {
        sans: ['Nunito', 'sans-serif'],
        serif: ['Livvic', 'serif'],
      },
      borderRadius: {
        'theme': '7px',
      },
    },
  },
  plugins: [],
}

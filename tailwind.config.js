/** @type {import('tailwindcss').Config} */

module.exports = {
  content: [
    './index.html',
  ],
  theme: {
    extend: {
      fontFamily: {
        'bacasime': ['BacasimeCustom', 'serif'],
        'heading': ['FuturaCustom', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        volkhov: ['Volkhov', 'serif'],
        tinos: ['Tinos', 'serif'],
        lugrasimo: ['Lugrasimo', 'cursive'],
        dmserif: ['DM Serif Text', 'serif'],
      },
    },
  },
  plugins: [],
};

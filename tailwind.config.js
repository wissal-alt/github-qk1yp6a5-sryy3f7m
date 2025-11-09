/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        volkhov: ['Volkhov', 'serif'],
        tinos: ['Tinos', 'serif'],
        lugrasimo: ['Lugrasimo', 'cursive'],
        dmserif: ['DM Serif Text', 'serif'],
      },
      colors: {
        dark: {
          bg: '#111113',
          card: '#1a1a1c',
          text: '#e5e5e5',
          border: '#2a2a2d',
        },
      },
    },
  },
  plugins: [],
};

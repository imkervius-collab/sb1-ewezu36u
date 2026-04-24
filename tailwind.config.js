/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#e8ebf0',
          100: '#c5cdd9',
          200: '#9eaabb',
          300: '#77879d',
          400: '#596f8c',
          500: '#3b577b',
          600: '#354d6f',
          700: '#2b405e',
          800: '#22344e',
          900: '#1a2744',
          950: '#0f1729',
        },
        teal: {
          50: '#e6f9f7',
          100: '#b3efe8',
          200: '#80e5d9',
          300: '#4ddbca',
          400: '#26d4bf',
          500: '#00b4a6',
          600: '#009e92',
          700: '#007d74',
          800: '#005c56',
          900: '#003b38',
        },
      },
      fontFamily: {
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
        serif: ['"DM Serif Display"', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
};

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        nexus: {
          50: '#f5f7fb',
          100: '#eaf0fb',
          200: '#cfe3f8',
          300: '#a8cfff',
          400: '#6fa9ff',
          500: '#2f78ff',
          600: '#005B96', // Azul institucional (principal)
          700: '#004b79',
          800: '#003a5a',
          900: '#001f2e'
        },
        biotox: {
          50: '#f5f7fb',
          100: '#eaf0fb',
          200: '#cfe3f8',
          300: '#a8cfff',
          400: '#6fa9ff',
          500: '#2f78ff',
          600: '#005B96',
          700: '#004b79',
          800: '#003a5a',
          900: '#001f2e'
        },
        'nexus-green': {
          DEFAULT: '#4CAF50',
          600: '#4CAF50'
        },
        'nexus-gray': '#555555'
      },
      fontFamily: {
        montserrat: ['Montserrat', 'sans-serif'],
        openSans: ['Open Sans', 'sans-serif']
      }
    },
  },
  plugins: [],
};

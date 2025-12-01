/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        nexus: {
          DEFAULT: '#005B96',
          50: '#eef7fb',
          100: '#d6eef8',
          200: '#afdef0',
          300: '#7ccfed',
          400: '#4ba3d9',
          500: '#005B96',
          600: '#00497a',
          700: '#00345c',
          800: '#00243f',
          900: '#001225'
        },
        'nexus-green': {
          DEFAULT: '#4CAF50',
          50: '#e8f5e9',
          100: '#c8e6c9',
          200: '#a5d6a7',
          300: '#81c784',
          400: '#66bb6a',
          500: '#4caf50',
          600: '#43a047',
          700: '#388e3c',
          800: '#2e7d32',
          900: '#1b5e20'
        },
        'nexus-gray': {
          DEFAULT: '#555555',
          50: '#f7f7f7',
          100: '#efefef',
          200: '#e0e0e0',
          300: '#cfcfcf',
          400: '#afafaf',
          500: '#777777',
          600: '#666666',
          700: '#555555',
          800: '#444444',
          900: '#2b2b2b'
        },
        // cores semânticas de apoio
        'nexus-accent': '#00b3ff',
        'nexus-action': '#2a9d8f'
      },
      fontFamily: {
        heading: ['Inter', 'sans-serif'],
        body: ['Inter', 'sans-serif']
      },
      container: {
        center: true,
        padding: {
          DEFAULT: '1rem',
          sm: '2rem',
          lg: '4rem',
          xl: '6rem'
        }
      }
    }
  },
  plugins: [],
};

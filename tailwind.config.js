/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        pixel: {
          primary: '#FF9500',
          accent: '#4A90E2',
          bg: '#FFF8F0',
          dark: '#1A2A4A',
          shadow: '#000000',
        },
      },
      fontFamily: {
        pixel: ['Galmuri11', 'monospace'],
      },
    },
  },
  plugins: [],
};

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#1EA65A',
        accent: '#117B3A',
        neutral: '#F6F7F8',
      },
    },
  },
  plugins: [],
};

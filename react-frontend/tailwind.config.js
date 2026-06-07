/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0F4C81',
          dark: '#0A3660',
          light: '#1A6BB5',
        },
        secondary: '#1F2937',
        accent: {
          DEFAULT: '#F59E0B',
          dark: '#D97706',
        }
      }
    },
  },
  plugins: [],
}

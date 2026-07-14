/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        carsBlue: {
          DEFAULT: '#1A5CFF', // approx new bright blue
          light: '#2E6FF2',
        },
        carsOrange: '#EF6E0B',
        carsDark: '#465166',
        carsBg: '#F7F8FA',
      }
    },
  },
  plugins: [],
}

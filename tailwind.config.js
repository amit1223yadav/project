
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#2EC4B6",
          dark: "#239E93",
          light: "#8AE1DA"
        },
        ink: "#1F2937"
      }
    },
  },
  plugins: [],
}

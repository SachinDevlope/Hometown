/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#FFFDEE",
          100: "#E2FBCE",
          500: "#E3EF26",
          700: "#076653",
          800: "#0C342C",
          900: "#06231D",
        },
      },
      backgroundImage: {
        'gradient-hometown':
          'linear-gradient(135deg, #E3EF26, #076653, #0C342C, #06231D)',
      },
      boxShadow: {
        'soft-lg': '0 10px 25px rgba(0, 0, 0, 0.15)',
      },
    },
  },
  plugins: [],
}
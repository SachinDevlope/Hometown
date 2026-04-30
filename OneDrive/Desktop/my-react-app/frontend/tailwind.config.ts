import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#FFFDEE',
          100: '#E2FBCE',
          400: '#E3EF26',
          600: '#076653',
          700: '#0C342C',
          900: '#06231D',
        },
        gradient: {
          start: '#E3EF26',
          mid1: '#076653',
          mid2: '#0C342C',
          end: '#06231D',
        },
      },
      backgroundImage: {
        'gradient-hometown': 'linear-gradient(135deg, #E3EF26 0%, #076653 35%, #0C342C 70%, #06231D 100%)',
        'gradient-light': 'linear-gradient(135deg, #E2FBCE 0%, #FFFDEE 100%)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};

export default config;

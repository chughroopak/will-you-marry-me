/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'love-pink': {
          light: '#FFE4EC',
          soft: '#F8BBD9',
          DEFAULT: '#E91E63',
          deep: '#C2185B',
        },
        'cream': '#FFF8F0',
      },
      fontFamily: {
        playful: ['"Dancing Script"', 'cursive'],
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translate(0, 0) rotate(0deg)' },
          '25%': { transform: 'translate(10px, -15px) rotate(5deg)' },
          '50%': { transform: 'translate(-5px, -25px) rotate(-3deg)' },
          '75%': { transform: 'translate(15px, -10px) rotate(2deg)' },
        },
      },
      animation: {
        float: 'float 8s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}

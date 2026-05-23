/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        amber: {
          400: '#F5A623',
          300: '#F7B84B',
        },
      },
      fontFamily: {
        oswald: ['Oswald', 'sans-serif'],
        bebas:  ['Bebas Neue', 'sans-serif'],
        dm:     ['DM Sans', 'sans-serif'],
        sans:   ['DM Sans', 'sans-serif'],
      },
      animation: {
        'bounce-slow': 'bounce 2s infinite',
        'pulse-slow':  'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float':       'float 4s ease-in-out infinite',
      },
      backdropBlur: {
        xs: '2px',
      },
      screens: {
        xs: '480px',
      },
    },
  },
  plugins: [],
}

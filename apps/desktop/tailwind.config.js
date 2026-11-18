/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/renderer/index.html',
    './src/renderer/src/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          900: '#0F233D',
          800: '#142F52', // PRD specified brand navy
          700: '#1B3C68'
        },
        qbblue: {
          DEFAULT: '#2162A5', // PRD specified brand blue
          light: '#3178C6',
          dark: '#184D83'
        },
        qbgray: {
          bg: '#F4F7FA', // PRD specified light gray
          border: '#E2E8F0',
          text: '#4A5568'
        },
        qbdanger: '#C83A3A' // PRD specified danger red
      }
    }
  },
  plugins: []
};

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/renderer/index.html',
    './src/renderer/src/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        // Approved Charcoal & Graphite Palette
        charcoal: {
          950: '#0F0F0F',
          900: '#141414',
          850: '#1A1A1A', // Primary sidebar background
          800: '#222222',
          700: '#303030', // Sidebar hover surface
          600: '#404040', // Sidebar active surface
          500: '#525252'
        },
        sidebar: {
          DEFAULT: '#1A1A1A',
          hover: '#303030',
          active: '#404040',
          border: '#282828'
        },
        // Approved Signature Gold / Amber Accent
        gold: {
          DEFAULT: '#F5B400',
          hover: '#D99E00',
          light: '#FFFBEB',
          muted: '#FEF3C7',
          dark: '#B45309'
        },
        // Earth tones for Quarry/Pit branding
        earth: {
          brown: '#8D6E63',
          taupe: '#A1887F',
          light: '#D7CCC8'
        },
        // Compatibility Aliases for seamless migration
        navy: {
          900: '#141414',
          800: '#1A1A1A',
          700: '#303030',
          600: '#404040'
        },
        qbblue: {
          DEFAULT: '#F5B400', // Migrated to approved gold
          hover: '#D99E00',
          light: '#FEF3C7',
          dark: '#B45309'
        },
        qbgray: {
          bg: '#F5F5F5',     // Approved light-gray workspace
          border: '#E6E6E6', // Clean structural border
          surface: '#FFFFFF',
          text: '#1A1A1A',   // Deep charcoal text
          muted: '#64748B'   // Secondary text
        },
        qbsuccess: '#15803D',
        qbwarning: '#D97706',
        qbdanger: '#DC2626'
      },
      fontFamily: {
        sans: ['Inter', 'Segoe UI', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'Consolas', 'monospace']
      }
    }
  },
  plugins: []
};

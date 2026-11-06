/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          50: '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#86efac',
          400: '#4ade80',
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d',
          800: '#166534',
          900: '#14532d',
          950: '#0b351d',
        },
        agri: {
          bg: '#FAFAF5',
          card: '#FFFFFF',
          dark: '#0F2618',
          deep: '#183824',
          primary: '#1F5A37',
          emerald: '#2E7D47',
          lime: '#4E9F3D',
          mint: '#D8F3DC',
          gold: '#E5A93C',
          amber: '#F59E0B',
          earth: '#8B5A2B',
          stone: '#59655D',
          muted: '#F3F4EC',
          border: '#E3E7DE',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(15, 38, 24, 0.06), 0 2px 6px -1px rgba(15, 38, 24, 0.04)',
        'soft-lg': '0 12px 32px -4px rgba(15, 38, 24, 0.08), 0 4px 12px -2px rgba(15, 38, 24, 0.04)',
        'glow': '0 0 25px -5px rgba(46, 125, 71, 0.25)',
      }
    },
  },
  plugins: [],
}

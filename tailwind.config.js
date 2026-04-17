/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#0A0A14', // Deep Void
        surface: '#12121A', // Slightly lighter for cards
        surfaceHover: '#1A1A24', // Hover state
        accent: '#7B61FF', // Plasma
        textLight: '#F0EFF4', // Ghost / Cream
        textMuted: '#8A8A93', // Muted for secondary text
        dark: '#18181B', // Graphite
      },
      fontFamily: {
        sans: ['Sora', 'sans-serif'],
        serif: ['"Instrument Serif"', 'serif'],
        mono: ['"Fira Code"', 'monospace'],
      },
      transitionTimingFunction: {
        'magnetic': 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        'spring': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      }
    },
  },
  plugins: [],
}

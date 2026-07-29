/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: ['class', '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FAF8F5',
          100: '#F3EFE6',
          200: '#E7E0D2',
        },
        charcoal: {
          900: '#0B0D12',
          800: '#12151F',
          700: '#1A1E2B',
          600: '#252B3C',
        },
        skyblue: '#0284C7',
        amberwarm: '#D97706',
        emeraldgreen: '#059669',
      },
      fontFamily: {
        serif: ['Instrument Serif', 'Georgia', 'serif'],
        sans: ['Plus Jakarta Sans', '-apple-system', 'sans-serif'],
        code: ['Space Grotesk', 'monospace'],
      },
      borderRadius: {
        '2xl': '20px',
        '3xl': '28px',
      }
    },
  },
  plugins: [],
}

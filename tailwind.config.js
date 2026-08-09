/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          50: '#FAF6EE',
          100: '#F2E8D3',
          200: '#E5D1A6',
          300: '#D7B978',
          400: '#CAA352',
          500: '#C5A059',
          600: '#B8934A',
          700: '#967435',
          800: '#765928',
          900: '#5A421D',
        },
        charcoal: {
          50: '#F6F7F9',
          100: '#E2E6ED',
          200: '#C4CBD8',
          300: '#9CA7BC',
          400: '#6E7D9A',
          500: '#4B5774',
          600: '#333D55',
          700: '#22293A',
          800: '#161B27',
          900: '#0F131D',
          950: '#0B0E17',
        },
        ivory: {
          50: '#FCFCFA',
          100: '#FAFAF5',
          200: '#F5F2EB',
          300: '#EBE5D9',
          400: '#DED6C4',
        }
      },
      fontFamily: {
        serif: ['var(--font-playfair)', 'Playfair Display', 'Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['var(--font-jakarta)', 'Plus Jakarta Sans', 'Inter', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gold-shimmer': 'linear-gradient(135deg, #D7B978 0%, #C5A059 50%, #967435 100%)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        }
      }
    },
  },
  plugins: [],
}

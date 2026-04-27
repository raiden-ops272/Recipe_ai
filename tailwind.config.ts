import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FDFCF8',
          100: '#FAF8F0',
          200: '#F5F0E3',
          300: '#EDE6D3',
          400: '#E5D9B6',
          500: '#D4C4A8',
        },
        sage: {
          50: '#F4F7F4',
          100: '#E8F0E8',
          200: '#D4E4D4',
          300: '#B8D4B8',
          400: '#8FBF8F',
          500: '#6BA36B',
          600: '#4A7C4A',
          700: '#3D663D',
        },
        warm: {
          beige: '#F5F0E8',
          sand: '#EDE6D3',
          tan: '#D4C4A8',
          brown: '#8B7355',
          dark: '#5C4A3A',
        },
        mint: {
          50: '#F0F9F4',
          100: '#E1F3EA',
          200: '#C3E7D5',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem',
        '3xl': '2rem',
      },
      boxShadow: {
        'soft': '0 4px 20px rgba(139, 115, 85, 0.08)',
        'soft-lg': '0 8px 30px rgba(139, 115, 85, 0.12)',
        'inner-soft': 'inset 0 2px 8px rgba(139, 115, 85, 0.06)',
      },
    },
  },
  plugins: [],
}
export default config

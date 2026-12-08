/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#0B1220',
          900: '#111C30',
          800: '#182640',
          700: '#223354',
        },
        electric: {
          500: '#3B82F6',
          400: '#60A5FA',
          600: '#2563EB',
        },
        cyan: {
          400: '#22D3EE',
          300: '#67E8F9',
          500: '#06B6D4',
        },
        slate: {
          50: '#F8FAFC',
          300: '#CBD5E1',
          400: '#A8B3C7',
        },
      },
      fontFamily: {
        sans: ['Inter', 'Manrope', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Manrope', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 40px -10px rgba(59, 130, 246, 0.35)',
        'glow-cyan': '0 0 35px -8px rgba(34, 211, 238, 0.3)',
        card: '0 10px 30px -10px rgba(2, 6, 23, 0.6)',
      },
    },
  },
  plugins: [],
};
